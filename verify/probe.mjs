// one-off diagnostic for the failing verify job; prints facts only
import fs from "node:fs";
import { decodeErrorResult } from "viem";
const abi = JSON.parse(fs.readFileSync(new URL("../app/src/contract.json", import.meta.url), "utf8")).abi;
const MARKET = "https://sealedbid.lercomigo.space/swarm/market/market.json";
const NEAR = ["https://archival-rpc.testnet.fastnear.com", "https://rpc.testnet.near.org", "https://test.rpc.fastnear.com", "https://archival-rpc.testnet.near.org", "https://near-testnet.lava.build", "https://rpc.testnet.pagoda.co", "https://testnet-rpc.nearblocks.io"];
const ETH = "https://ethereum-sepolia-rpc.publicnode.com";
async function rpc(url, method, params) {
  const t0 = Date.now();
  try {
    const r = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }), signal: AbortSignal.timeout(30000) });
    const txt = await r.text(); let j; try { j = JSON.parse(txt); } catch { j = { raw: txt.slice(0, 200) }; }
    return { http: r.status, ms: Date.now() - t0, ...j };
  } catch (e) { return { http: 0, ms: Date.now() - t0, err: String(e.cause?.code || e.message) }; }
}
const eth = async (m, p) => (await rpc(ETH, m, p)).result;
let market;
console.log("== market.json");
try { const r = await fetch(MARKET, { signal: AbortSignal.timeout(30000) }); console.log("HTTP", r.status); market = await r.json(); console.log("updated", market.updated, "rounds", market.rounds.length, "first", market.rounds[0]?.auction, "last", market.rounds.at(-1)?.auction); }
catch (e) { console.log("market fetch failed:", e.cause?.code || e.message); market = JSON.parse(fs.readFileSync(new URL("./market.snapshot.json", import.meta.url), "utf8")); }

const PAY = { h: "6efaD2jVhRAdUpoTj5CavzbF8PVMcq3TUiyLL3MxnpmZ", s: "nova.fleet.ssmarket-anderssonm.testnet" };
console.log("\n== NEAR endpoints (tx of 10/12 payment, then status)");
for (const u of NEAR) {
  const a = await rpc(u, "status", []); const b = await rpc(u, "tx", { tx_hash: PAY.h, sender_account_id: PAY.s, wait_until: "NONE" });
  console.log(u, "| status:", a.http, a.ms + "ms", a.err || (a.error ? JSON.stringify(a.error).slice(0, 120) : "ok"), "| tx:", b.http, b.ms + "ms", b.err || (b.error ? JSON.stringify(b.error).slice(0, 160) : "ok"));
}
// burst test: 20 quick status calls each
for (const u of [NEAR[0], NEAR[1], NEAR[2]]) {
  let ok = 0, lim = 0; const t0 = Date.now();
  for (let i = 0; i < 20; i++) { const r = await rpc(u, "tx", { tx_hash: PAY.h, sender_account_id: PAY.s, wait_until: "NONE" }); if (r.result) ok++; else if (/429|limit/i.test(JSON.stringify(r))) lim++; }
  console.log("burst", u, "ok", ok, "rate-limited", lim, Date.now() - t0, "ms");
}
async function nearTx(h, s) { for (const u of NEAR) { const r = await rpc(u, "tx", { tx_hash: h, sender_account_id: s, wait_until: "NONE" }); if (r.result) return r.result; } return null; }

console.log("\n== rounds with an entry recorded as not ok, or failing payments");
for (const round of market.rounds) {
  const bad = [...round.txs.filter((t) => t.ok === false).map((t) => ["tx", t]), ...round.payments.filter((p) => p.ok === false).map((p) => ["pay", p]), ...round.agents.filter((a) => a.ok === false).map((a) => ["agent", a])];
  if (!bad.length && !round.note) continue;
  console.log(`#${round.auction}`, round.note ? "note: " + round.note.slice(0, 160) : "", JSON.stringify(bad.map(([k, x]) => [k, x.what || x.agent || x.name, x.error || x.reason || null])).slice(0, 400));
}

console.log("\n== payment tx detail");
const tx = await nearTx(PAY.h, PAY.s);
if (tx) for (const r of tx.receipts_outcome) console.log(r.outcome.executor_id, JSON.stringify(r.outcome.status).slice(0, 300), JSON.stringify(r.outcome.logs).slice(0, 300));
const pr = market.rounds.find((r) => r.payments?.some((p) => p.near === PAY.h));
console.log("dashboard record for it:", JSON.stringify(pr?.payments));

console.log("\n== every Sepolia tx in the market whose receipt status is 0x0");
for (const round of market.rounds) {
  const list = [...round.txs.filter((t) => t.eth).map((t) => [t.what, t.eth, t.ok]), ...round.agents.filter((a) => a.eth).map((a) => [a.name + " " + a.action, a.eth, a.ok])];
  for (const [what, h, ok] of list) {
    const rc = await eth("eth_getTransactionReceipt", [h]);
    if (!rc || rc.status !== "0x0") continue;
    const t = await eth("eth_getTransactionByHash", [h]);
    const blk = await eth("eth_getBlockByNumber", [rc.blockNumber, false]);
    const replay = await rpc(ETH, "eth_call", [{ from: t.from, to: t.to, data: t.input, gas: t.gas }, "0x" + (BigInt(rc.blockNumber) - 1n).toString(16)]);
    let reason = replay.error ? JSON.stringify(replay.error).slice(0, 160) : "replay succeeded";
    try { if (replay.error?.data) reason = decodeErrorResult({ abi, data: replay.error.data }).errorName; } catch {}
    console.log(`#${round.auction} ${what} dashboardOk=${ok} gasUsed=${BigInt(rc.gasUsed)} gasLimit=${BigInt(t.gas)} blockTime=${BigInt(blk.timestamp)} replay@prev=${reason}`);
  }
}

console.log("\n== balances");
const view = async (acct, fn, args) => { const r = await rpc(NEAR[2], "query", { request_type: "call_function", finality: "final", account_id: acct, method_name: fn, args_base64: Buffer.from(JSON.stringify(args)).toString("base64") }); return r.result ? JSON.parse(Buffer.from(r.result.result).toString()) : JSON.stringify(r.error || r.err).slice(0, 120); };
for (const v of market.vaults || []) {
  const acc = await rpc(NEAR[2], "query", { request_type: "view_account", finality: "final", account_id: v });
  const cfg = await view(v, "get_config", {});
  const own = cfg?.owner ? await rpc(NEAR[2], "query", { request_type: "view_account", finality: "final", account_id: cfg.owner }) : null;
  console.log(v, "NEAR", acc.result ? Number(BigInt(acc.result.amount) / 10n ** 21n) / 1000 : "?", "wNEAR", await view("wrap.testnet", "ft_balance_of", { account_id: v }), "owner", cfg?.owner, "owner NEAR", own?.result ? Number(BigInt(own.result.amount) / 10n ** 21n) / 1000 : "?");
}
