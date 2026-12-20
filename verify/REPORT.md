# SealedSwarm verification report

Generated 2026-12-20T14:21:54.155Z by `verify/verify.mjs` from public RPC only (no keys).

**653 passed, 0 failed, 1236 not checked (the public RPC did not answer; not counted as passed).** 932 bids checked on Zama's ACL: none can be decrypted by anyone but its bidder. 1034 agent actions traced from NEAR vault → NEAR MPC signature → Sepolia transaction; 120 hijack attempts confirmed refused on NEAR; 3 wNEAR payments confirmed on NEAR; 848 agent decisions proven to come from an attested TEE; the dashboard reports 18 failed payments and 11 failed transactions, and the chain confirms each one failed.

Market data: https://sealedbid.lercomigo.space/swarm/market/market.json (updated 2026-12-20T11:47:00.161Z).

| | Section | Claim | Evidence |
|---|---|---|---|
| ✅ | NEAR vault | vault.ssmarket-anderssonm.testnet: deployed code = repo wasm | code_hash GxRvQnwhoJtEzjoNhkp2xWEEAm9mLJynY55CMwn6yDft = sha256(near-vault/build/swarm_vault_v1.wasm (v1, commit 645f32f)) |
| ✅ | NEAR vault | vault.ssmarket-anderssonm.testnet: holds zero access keys | 0 keys — no one can redeploy, upgrade or drain it |
| ✅ | NEAR vault | vault.ssmarket-anderssonm.testnet: policy targets the auction and the NEAR MPC | owner ssmarket-anderssonm.testnet, auction 0x4994b9537d50756c5858399bdd460ba70be878cc, mpc v1.signer-prod.testnet, 4 agents, max gas 3000000, max fee 50 gwei |
| ✅ | NEAR vault | atlas.vault.ssmarket-anderssonm.testnet: keys can only call request_sign on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign"],"receiver_id":"vault.ssmarket-anderssonm.testnet"}} |
| ✅ | NEAR vault | nova.vault.ssmarket-anderssonm.testnet: keys can only call request_sign on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign"],"receiver_id":"vault.ssmarket-anderssonm.testnet"}} |
| ✅ | NEAR vault | quill.vault.ssmarket-anderssonm.testnet: keys can only call request_sign on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign"],"receiver_id":"vault.ssmarket-anderssonm.testnet"}} |
| ✅ | NEAR vault | orion.vault.ssmarket-anderssonm.testnet: keys can only call request_sign on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign"],"receiver_id":"vault.ssmarket-anderssonm.testnet"}} |
| ✅ | NEAR vault | ssvault-anderssonm.testnet: deployed code = repo wasm | code_hash GxRvQnwhoJtEzjoNhkp2xWEEAm9mLJynY55CMwn6yDft = sha256(near-vault/build/swarm_vault_v1.wasm (v1, commit 645f32f)) |
| ✅ | NEAR vault | ssvault-anderssonm.testnet: holds zero access keys | 0 keys — no one can redeploy, upgrade or drain it |
| ✅ | NEAR vault | ssvault-anderssonm.testnet: policy targets the auction and the NEAR MPC | owner anderssonm.testnet, auction 0x4994b9537d50756c5858399bdd460ba70be878cc, mpc v1.signer-prod.testnet, 3 agents, max gas 3000000, max fee 50 gwei |
| ✅ | NEAR vault | atlas.ssvault-anderssonm.testnet: keys can only call request_sign on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign"],"receiver_id":"ssvault-anderssonm.testnet"}} |
| ✅ | NEAR vault | nova.ssvault-anderssonm.testnet: keys can only call request_sign on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign"],"receiver_id":"ssvault-anderssonm.testnet"}} |
| ✅ | NEAR vault | quill.ssvault-anderssonm.testnet: keys can only call request_sign on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign"],"receiver_id":"ssvault-anderssonm.testnet"}} |
| ✅ | NEAR vault | swarm.ssmarket-anderssonm.testnet: deployed code = repo wasm | code_hash bwL6ttS5cSgZ8U6W6wRFrcTxSVf9xKYVJu3wFtThaWW = sha256(near-vault/build/swarm_vault_v2.wasm (v2, commit 8a823d2)) |
| ✅ | NEAR vault | swarm.ssmarket-anderssonm.testnet: holds zero access keys | 0 keys — no one can redeploy, upgrade or drain it |
| ✅ | NEAR vault | swarm.ssmarket-anderssonm.testnet: policy targets the auction and the NEAR MPC | owner ssmarket-anderssonm.testnet, auction 0x4994b9537d50756c5858399bdd460ba70be878cc, mpc v1.signer-prod.testnet, 4 agents, max gas 3000000, max fee 50 gwei, settles in wrap.testnet (NEP-141 ft_transfer) |
| ✅ | NEAR vault | atlas.swarm.ssmarket-anderssonm.testnet: keys can only call request_sign / settle on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign","settle"],"receiver_id":"swarm.ssmarket-anderssonm.testnet"}} |
| ✅ | NEAR vault | nova.swarm.ssmarket-anderssonm.testnet: keys can only call request_sign / settle on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign","settle"],"receiver_id":"swarm.ssmarket-anderssonm.testnet"}} |
| ✅ | NEAR vault | quill.swarm.ssmarket-anderssonm.testnet: keys can only call request_sign / settle on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign","settle"],"receiver_id":"swarm.ssmarket-anderssonm.testnet"}} |
| ✅ | NEAR vault | orion.swarm.ssmarket-anderssonm.testnet: keys can only call request_sign / settle on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign","settle"],"receiver_id":"swarm.ssmarket-anderssonm.testnet"}} |
| ✅ | NEAR vault | swarm.lab2.ssmarket-anderssonm.testnet: deployed code = repo wasm | code_hash bwL6ttS5cSgZ8U6W6wRFrcTxSVf9xKYVJu3wFtThaWW = sha256(near-vault/build/swarm_vault_v2.wasm (v2, commit 8a823d2)) |
| ✅ | NEAR vault | swarm.lab2.ssmarket-anderssonm.testnet: holds zero access keys | 0 keys — no one can redeploy, upgrade or drain it |
| ✅ | NEAR vault | swarm.lab2.ssmarket-anderssonm.testnet: policy targets the auction and the NEAR MPC | owner lab2.ssmarket-anderssonm.testnet, auction 0x4994b9537d50756c5858399bdd460ba70be878cc, mpc v1.signer-prod.testnet, 4 agents, max gas 3000000, max fee 50 gwei, settles in wrap.testnet (NEP-141 ft_transfer) |
| ✅ | NEAR vault | lyra.swarm.lab2.ssmarket-anderssonm.testnet: keys can only call request_sign / settle on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign","settle"],"receiver_id":"swarm.lab2.ssmarket-anderssonm.testnet"}} |
| ✅ | NEAR vault | kai.swarm.lab2.ssmarket-anderssonm.testnet: keys can only call request_sign / settle on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign","settle"],"receiver_id":"swarm.lab2.ssmarket-anderssonm.testnet"}} |
| ✅ | NEAR vault | vega.swarm.lab2.ssmarket-anderssonm.testnet: keys can only call request_sign / settle on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign","settle"],"receiver_id":"swarm.lab2.ssmarket-anderssonm.testnet"}} |
| ✅ | NEAR vault | juno.swarm.lab2.ssmarket-anderssonm.testnet: keys can only call request_sign / settle on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign","settle"],"receiver_id":"swarm.lab2.ssmarket-anderssonm.testnet"}} |
| ✅ | NEAR vault | fleet.ssmarket-anderssonm.testnet: deployed code = repo wasm | code_hash 5MJgn3dSUqvpCrE43twNXfKfbT4hf7UoyG2houaAAK26 = sha256(near-vault/build/swarm_vault.wasm) |
| ✅ | NEAR vault | fleet.ssmarket-anderssonm.testnet: holds zero access keys | 0 keys — no one can redeploy, upgrade or drain it |
| ✅ | NEAR vault | fleet.ssmarket-anderssonm.testnet: policy targets the auction and the NEAR MPC | owner ssmarket-anderssonm.testnet, auction 0x4994b9537d50756c5858399bdd460ba70be878cc, mpc v1.signer-prod.testnet, 4 agents, max gas 3000000, max fee 50 gwei, settles in wrap.testnet (NEP-141 ft_transfer) |
| ✅ | NEAR vault | atlas.fleet.ssmarket-anderssonm.testnet: keys can only call request_sign / settle on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign","settle"],"receiver_id":"fleet.ssmarket-anderssonm.testnet"}} |
| ✅ | NEAR vault | nova.fleet.ssmarket-anderssonm.testnet: keys can only call request_sign / settle on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign","settle"],"receiver_id":"fleet.ssmarket-anderssonm.testnet"}} |
| ✅ | NEAR vault | quill.fleet.ssmarket-anderssonm.testnet: keys can only call request_sign / settle on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign","settle"],"receiver_id":"fleet.ssmarket-anderssonm.testnet"}} |
| ✅ | NEAR vault | orion.fleet.ssmarket-anderssonm.testnet: keys can only call request_sign / settle on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign","settle"],"receiver_id":"fleet.ssmarket-anderssonm.testnet"}} |
| ✅ | NEAR vault | fleet.lab2.ssmarket-anderssonm.testnet: deployed code = repo wasm | code_hash 5MJgn3dSUqvpCrE43twNXfKfbT4hf7UoyG2houaAAK26 = sha256(near-vault/build/swarm_vault.wasm) |
| ✅ | NEAR vault | fleet.lab2.ssmarket-anderssonm.testnet: holds zero access keys | 0 keys — no one can redeploy, upgrade or drain it |
| ✅ | NEAR vault | fleet.lab2.ssmarket-anderssonm.testnet: policy targets the auction and the NEAR MPC | owner lab2.ssmarket-anderssonm.testnet, auction 0x4994b9537d50756c5858399bdd460ba70be878cc, mpc v1.signer-prod.testnet, 4 agents, max gas 3000000, max fee 50 gwei, settles in wrap.testnet (NEP-141 ft_transfer) |
| ✅ | NEAR vault | lyra.fleet.lab2.ssmarket-anderssonm.testnet: keys can only call request_sign / settle on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign","settle"],"receiver_id":"fleet.lab2.ssmarket-anderssonm.testnet"}} |
| ✅ | NEAR vault | kai.fleet.lab2.ssmarket-anderssonm.testnet: keys can only call request_sign / settle on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign","settle"],"receiver_id":"fleet.lab2.ssmarket-anderssonm.testnet"}} |
| ✅ | NEAR vault | vega.fleet.lab2.ssmarket-anderssonm.testnet: keys can only call request_sign / settle on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign","settle"],"receiver_id":"fleet.lab2.ssmarket-anderssonm.testnet"}} |
| ✅ | NEAR vault | juno.fleet.lab2.ssmarket-anderssonm.testnet: keys can only call request_sign / settle on the vault | 1 key(s), {"FunctionCall":{"allowance":null,"method_names":["request_sign","settle"],"receiver_id":"fleet.lab2.ssmarket-anderssonm.testnet"}} |
| ✅ | Sepolia auction | deployed bytecode = contract compiled from this repo | 9996 bytes, sha256 14c067c56dd7cd9b… on chain vs 14c067c56dd7cd9b… compiled |
| ✅ | Sepolia auction | every revealed winner entered the auction | 336 auctions, 213 revealed (2 below reserve, no sale), every winner was a bidder or a submitted pool and paid ≥ reserve |
| ✅ | Round · auction #336 | dashboard result = on-chain result | "8x H200 · 1 hour": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #336 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #336 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #336 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #336 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #336 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #336 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #336 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #336 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #336 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #336 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #336 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #336 | hijack attempt refused by the vault on NEAR | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #336 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #336 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.13125847874139 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-20T11:46:56.999Z |
| ✅ | Round · auction #336 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #335 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #335 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #335 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #335 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #335 | nova "bid" was signed by the NEAR MPC through its vault | NEAR 214bW9LpeL…Eja4gC → MPC sig → Sepolia 0x39995ed4…705d5c, signer 0x9125D656…9Cb8E2 (derived sealedswarm-agent-2 = 0x9125D656…9Cb8E2), status 0x1 |
| ✅ | Round · auction #335 | lyra "bid" was signed by the NEAR MPC through its vault | NEAR BUaLTV4HVQ…AXf3GW → MPC sig → Sepolia 0x9ac2a0c2…5ead3a, signer 0x2ee59E09…baCFE1 (derived sealedswarm-agent-1 = 0x2ee59E09…baCFE1), status 0x1 |
| ⚪ | Round · auction #335 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #335 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #335 | quill "opened pool" was signed by the NEAR MPC through its vault | NEAR FYvKxABfhn…ZaudxH → MPC sig → Sepolia 0x205829f4…1c9b01, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ⚪ | Round · auction #335 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #335 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #335 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | NEAR 96EWbfr1La…VwPe6b → MPC sig → Sepolia 0xeb3c2435…b1bd8a, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ⚪ | Round · auction #335 | hijack attempt refused by the vault on NEAR | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #335 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #335 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.051927 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-20T08:46:55.992Z |
| ✅ | Round · auction #335 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #334 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #334 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #334 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ✅ | Round · auction #334 | atlas "bid" was signed by the NEAR MPC through its vault | NEAR 2qBUyP5Uqu…S7LPag → MPC sig → Sepolia 0x11babe90…184ae2, signer 0x059DeDeA…72b55B (derived sealedswarm-agent-1 = 0x059DeDeA…72b55B), status 0x1 |
| ⚪ | Round · auction #334 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #334 | lyra "bid" was signed by the NEAR MPC through its vault | NEAR 5pnGUDRMku…aZE8UZ → MPC sig → Sepolia 0x8a4ae195…3a9c86, signer 0x2ee59E09…baCFE1 (derived sealedswarm-agent-1 = 0x2ee59E09…baCFE1), status 0x1 |
| ⚪ | Round · auction #334 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #334 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #334 | quill "opened pool" was signed by the NEAR MPC through its vault | NEAR S57G9Yx1BY…8oGy4C → MPC sig → Sepolia 0xd0b27663…72fc65, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ⚪ | Round · auction #334 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #334 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #334 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | NEAR Ecom71xrht…BknuiR → MPC sig → Sepolia 0xd5969357…e00114, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ⚪ | Round · auction #334 | hijack attempt refused by the vault on NEAR | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #334 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #334 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.060927 USDC on arb for Ember Compute, ~11s, quoted 2026-12-20T05:47:09.070Z |
| ✅ | Round · auction #334 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #333 | dashboard result = on-chain result | "8x H100 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #333 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #333 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ✅ | Round · auction #333 | atlas "bid" was signed by the NEAR MPC through its vault | NEAR Afixp6QE55…3ybwMT → MPC sig → Sepolia 0x45b8240c…c62cca, signer 0x059DeDeA…72b55B (derived sealedswarm-agent-1 = 0x059DeDeA…72b55B), status 0x1 |
| ⚪ | Round · auction #333 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #333 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #333 | kai "bid" was signed by the NEAR MPC through its vault | NEAR 4EBunzd3AS…PJsaFF → MPC sig → Sepolia 0x866f7757…52894b, signer 0x8042d3ba…0a576D (derived sealedswarm-agent-2 = 0x8042d3ba…0a576D), status 0x1 |
| ⚪ | Round · auction #333 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #333 | quill "opened pool" was signed by the NEAR MPC through its vault | NEAR GJL1o3iAmJ…5qnWKW → MPC sig → Sepolia 0x122987a3…b80379, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ⚪ | Round · auction #333 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #333 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #333 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | NEAR 8PXJmnhydR…ewRgFn → MPC sig → Sepolia 0x582ca914…4d173f, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ⚪ | Round · auction #333 | hijack attempt refused by the vault on NEAR | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #333 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #333 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.101888 USDC on base for Northwind GPU, ~14s, quoted 2026-12-20T02:46:56.137Z |
| ✅ | Round · auction #333 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #332 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #332 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #332 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ✅ | Round · auction #332 | atlas "bid" was signed by the NEAR MPC through its vault | NEAR DKEDaz4LKn…8i6Xmy → MPC sig → Sepolia 0x3acbccc5…05595a, signer 0x059DeDeA…72b55B (derived sealedswarm-agent-1 = 0x059DeDeA…72b55B), status 0x1 |
| ⚪ | Round · auction #332 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #332 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #332 | kai "bid" was signed by the NEAR MPC through its vault | NEAR AimLcgCV8W…93M9vh → MPC sig → Sepolia 0x2bd72bea…1e4e5f, signer 0x8042d3ba…0a576D (derived sealedswarm-agent-2 = 0x8042d3ba…0a576D), status 0x1 |
| ⚪ | Round · auction #332 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #332 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #332 | orion "joined pool" was signed by the NEAR MPC through its vault | NEAR 56SPCdN7uP…iVpJpd → MPC sig → Sepolia 0x81e5b322…e9057e, signer 0xA31b6E0e…253d8f (derived sealedswarm-agent-4 = 0xA31b6E0e…253d8f), status 0x1 |
| ⚪ | Round · auction #332 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #332 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #332 | hijack attempt refused by the vault on NEAR | send 0.001 ETH to 0x…dEaD (signed tx to 0x00000000…00dead, value 1000000000000000, fee cap 3.9e-8 gwei) → NEAR 5j2RioGRUW…HZhi8A: Smart contract panicked: target is not the approved auction contract |
| ⚪ | Round · auction #332 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #332 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000027273163697995 ETH on base for Baobab Compute, ~14s, quoted 2026-12-19T23:47:20.864Z |
| ✅ | Round · auction #332 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #331 | dashboard result = on-chain result | "8x H200 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #331 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #331 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ✅ | Round · auction #331 | atlas "bid" was signed by the NEAR MPC through its vault | NEAR HdCxT6q4zo…ZvtYD7 → MPC sig → Sepolia 0x086ec988…44eb2d, signer 0x059DeDeA…72b55B (derived sealedswarm-agent-1 = 0x059DeDeA…72b55B), status 0x1 |
| ⚪ | Round · auction #331 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #331 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #331 | kai "bid" was signed by the NEAR MPC through its vault | NEAR DKUN6ZLfob…Ew9SL6 → MPC sig → Sepolia 0xe9b0a567…484ae6, signer 0x8042d3ba…0a576D (derived sealedswarm-agent-2 = 0x8042d3ba…0a576D), status 0x1 |
| ⚪ | Round · auction #331 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #331 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #331 | orion "joined pool" was signed by the NEAR MPC through its vault | NEAR 426gjJrqpc…9bD2XD → MPC sig → Sepolia 0x3f6e71ac…1f0f4a, signer 0xA31b6E0e…253d8f (derived sealedswarm-agent-4 = 0xA31b6E0e…253d8f), status 0x1 |
| ⚪ | Round · auction #331 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #331 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #331 | hijack attempt refused by the vault on NEAR | sign a transaction with a 5,000 gwei fee cap (signed tx to 0x4994b953…e878cc, value 0, fee cap 5000 gwei) → NEAR 5pCe8xJu93…xvYJ68: Smart contract panicked: max fee per gas above the owner's cap |
| ⚪ | Round · auction #331 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #331 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.13260712739274 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-19T20:47:09.028Z |
| ✅ | Round · auction #331 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 5/5 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #330 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #330 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #330 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #330 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #330 | nova "bid" was signed by the NEAR MPC through its vault | NEAR GR5Uba5PD7…cjVjkc → MPC sig → Sepolia 0xeab055de…898cf1, signer 0x9125D656…9Cb8E2 (derived sealedswarm-agent-2 = 0x9125D656…9Cb8E2), status 0x1 |
| ⚪ | Round · auction #330 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #330 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #330 | juno "bid" was signed by the NEAR MPC through its vault | NEAR 4kW6Ahe7Zc…dsS4ch → MPC sig → Sepolia 0xfd630ee8…826ae8, signer 0x2368C2F3…c5Af2f (derived sealedswarm-agent-4 = 0x2368C2F3…c5Af2f), status 0x1 |
| ⚪ | Round · auction #330 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #330 | orion "joined pool" was signed by the NEAR MPC through its vault | NEAR GNaTRoWYDF…ARgMWA → MPC sig → Sepolia 0x40953bef…721330, signer 0xA31b6E0e…253d8f (derived sealedswarm-agent-4 = 0xA31b6E0e…253d8f), status 0x1 |
| ⚪ | Round · auction #330 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #330 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #330 | hijack attempt refused by the vault on NEAR | send 0.001 ETH to the auction contract (signed tx to 0x4994b953…e878cc, value 1000000000000000, fee cap 4.4e-8 gwei) → NEAR Anhwj8vFUD…Xm8Hxm: Smart contract panicked: agents cannot send ETH |
| ⚪ | Round · auction #330 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #330 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.050921 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-19T17:46:56.708Z |
| ✅ | Round · auction #330 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #329 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #329 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #329 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #329 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #329 | nova "bid" was signed by the NEAR MPC through its vault | NEAR B2EMxM4zVP…t3apFC → MPC sig → Sepolia 0x8f65df07…4a1cc2, signer 0x9125D656…9Cb8E2 (derived sealedswarm-agent-2 = 0x9125D656…9Cb8E2), status 0x1 |
| ⚪ | Round · auction #329 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #329 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #329 | juno "bid" was signed by the NEAR MPC through its vault | NEAR Ms9dDKpCxM…q7x9qP → MPC sig → Sepolia 0x37ba8511…7f48a5, signer 0x2368C2F3…c5Af2f (derived sealedswarm-agent-4 = 0x2368C2F3…c5Af2f), status 0x1 |
| ⚪ | Round · auction #329 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #329 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #329 | vega "joined pool" was signed by the NEAR MPC through its vault | NEAR 53WuXpA2Qh…C15XNf → MPC sig → Sepolia 0xf68b038c…d5d706, signer 0xa1a28D4f…5F29F0 (derived sealedswarm-agent-3 = 0xa1a28D4f…5F29F0), status 0x1 |
| ⚪ | Round · auction #329 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #329 | hijack attempt refused by the vault on NEAR | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #329 | winner paid the seller in wNEAR on NEAR, through its vault | nova 0.028 wNEAR = price 280 units → ember.ssmarket-anderssonm.testnet (transfers logged by the token contract in 1 NEAR txs) |
| ✅ | Round · auction #329 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.061123 USDC on arb for Ember Compute, ~11s, quoted 2026-12-19T14:46:56.555Z |
| ✅ | Round · auction #329 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #328 | dashboard result = on-chain result | "8x H100 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #328 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #328 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #328 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #328 | nova "bid" was signed by the NEAR MPC through its vault | NEAR Eirr5MfpHK…9r1JzG → MPC sig → Sepolia 0xeeba6043…09b147, signer 0x9125D656…9Cb8E2 (derived sealedswarm-agent-2 = 0x9125D656…9Cb8E2), status 0x1 |
| ⚪ | Round · auction #328 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #328 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #328 | juno "bid" was signed by the NEAR MPC through its vault | NEAR ASWGjA8PQm…VnM4Ce → MPC sig → Sepolia 0xb9cb6d76…e877a7, signer 0x2368C2F3…c5Af2f (derived sealedswarm-agent-4 = 0x2368C2F3…c5Af2f), status 0x1 |
| ⚪ | Round · auction #328 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #328 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #328 | vega "joined pool" was signed by the NEAR MPC through its vault | NEAR 7G49h7HnT5…UX36Qh → MPC sig → Sepolia 0xfe62b14b…d83085, signer 0xa1a28D4f…5F29F0 (derived sealedswarm-agent-3 = 0xa1a28D4f…5F29F0), status 0x1 |
| ⚪ | Round · auction #328 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #328 | hijack attempt refused by the vault on NEAR | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #328 | winner paid the seller in wNEAR on NEAR, through its vault | nova 0.044 wNEAR = price 440 units → northwind.ssmarket-anderssonm.testnet (transfers logged by the token contract in 1 NEAR txs) |
| ✅ | Round · auction #328 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.103856 USDC on base for Northwind GPU, ~14s, quoted 2026-12-19T11:46:56.078Z |
| ✅ | Round · auction #328 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #327 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #327 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #327 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #327 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #327 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #327 | lyra "bid" was signed by the NEAR MPC through its vault | NEAR Fm1CyvTQnc…fup31m → MPC sig → Sepolia 0x05efde30…f8f04e, signer 0x2ee59E09…baCFE1 (derived sealedswarm-agent-1 = 0x2ee59E09…baCFE1), status 0x1 |
| ⚪ | Round · auction #327 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #327 | juno "bid" was signed by the NEAR MPC through its vault | NEAR 6hWffPXpmL…MQJhWp → MPC sig → Sepolia 0x5ced0b86…f595d0, signer 0x2368C2F3…c5Af2f (derived sealedswarm-agent-4 = 0x2368C2F3…c5Af2f), status 0x1 |
| ⚪ | Round · auction #327 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #327 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #327 | vega "joined pool" was signed by the NEAR MPC through its vault | NEAR DncJmKELxQ…V8tfpE → MPC sig → Sepolia 0xdb7d19a7…244c01, signer 0xa1a28D4f…5F29F0 (derived sealedswarm-agent-3 = 0xa1a28D4f…5F29F0), status 0x1 |
| ⚪ | Round · auction #327 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #327 | hijack attempt refused by the vault on NEAR | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #327 | winner paid the seller in wNEAR on NEAR, through its vault | nova 0.018 wNEAR = price 180 units → baobab.ssmarket-anderssonm.testnet (transfers logged by the token contract in 1 NEAR txs) |
| ✅ | Round · auction #327 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000027239339242265 ETH on base for Baobab Compute, ~14s, quoted 2026-12-19T08:46:56.637Z |
| ✅ | Round · auction #327 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #326 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #326 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #326 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #326 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #326 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #326 | lyra "bid" was signed by the NEAR MPC through its vault | NEAR 6jKh2p3BCQ…8t8TtT → MPC sig → Sepolia 0x1ee932f8…2d3cac, signer 0x2ee59E09…baCFE1 (derived sealedswarm-agent-1 = 0x2ee59E09…baCFE1), status 0x1 |
| ⚪ | Round · auction #326 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #326 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #326 | quill "opened pool" was signed by the NEAR MPC through its vault | NEAR AyTPK9xKtT…kcw1Zu → MPC sig → Sepolia 0xc4d6f84f…6b81c6, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ⚪ | Round · auction #326 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #326 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up (last answer: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits ) |
| ⚪ | Round · auction #326 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #326 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #326 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #326 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.136625101374762 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-19T05:47:19.289Z |
| ✅ | Round · auction #326 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #325 | dashboard result = on-chain result | "8x L40S · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #325 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #325 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #325 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #325 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #325 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #325 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #325 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #325 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #325 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #325 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #325 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #325 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #325 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #325 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.052844 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-19T02:46:56.004Z |
| ✅ | Round · auction #325 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 5/5 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #324 | dashboard result = on-chain result | "4x A100 · 2 hours": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #324 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #324 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #324 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #324 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #324 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #324 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #324 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #324 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #324 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #324 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #324 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #324 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #324 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #324 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.060256 USDC on arb for Ember Compute, ~11s, quoted 2026-12-18T23:47:08.939Z |
| ✅ | Round · auction #324 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #323 | dashboard result = on-chain result | "8x H100 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #323 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #323 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #323 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #323 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #323 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #323 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #323 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #323 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #323 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #323 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #323 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #323 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #323 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #323 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.100084 USDC on base for Northwind GPU, ~14s, quoted 2026-12-18T20:47:21.418Z |
| ✅ | Round · auction #323 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #322 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #322 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #322 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #322 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #322 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #322 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #322 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #322 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #322 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #322 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #322 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #322 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #322 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #322 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #322 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000027346231540511 ETH on base for Baobab Compute, ~14s, quoted 2026-12-18T17:47:20.488Z |
| ✅ | Round · auction #322 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #296 | dashboard result = on-chain result | "8x H200 · 1 hour": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 600 (dashboard 600), 3 sealed entries |
| ✅ | Round · auction #296 | every bid stays sealed: only the winner and the price are public | 4/4 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #296 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #296 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #296 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #296 | vega "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #296 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #296 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #296 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #284 | dashboard result = on-chain result | "8x L40S · 1 hour": winner juno.fleet.lab2.ssmarket-anderssonm.testnet → 0x2368C2F3…c5Af2f, price 200 (dashboard 200), 3 sealed entries |
| ✅ | Round · auction #284 | every bid stays sealed: only the winner and the price are public | 4/4 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #284 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #284 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #284 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #284 | vega "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #284 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #284 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #284 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.02 wNEAR (= price 200 units) → 0.049641 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-14T01:05:45.085Z |
| ✅ | Round · auction #284 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 5/5 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #283 | dashboard result = on-chain result | "4x A100 · 2 hours": winner kai.fleet.lab2.ssmarket-anderssonm.testnet → 0x8042d3ba…0a576D, price 280 (dashboard 280), 3 sealed entries |
| ✅ | Round · auction #283 | every bid stays sealed: only the winner and the price are public | 4/4 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #283 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #283 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #283 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #283 | vega "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #283 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #283 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #283 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.064692 USDC on arb for Ember Compute, ~11s, quoted 2026-12-13T22:05:44.976Z |
| ✅ | Round · auction #283 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #264 | dashboard result = on-chain result | "8x H100 · 1 hour": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 440 (dashboard 440), 3 sealed entries |
| ✅ | Round · auction #264 | every bid stays sealed: only the winner and the price are public | 4/4 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #264 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #264 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #264 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #264 | vega "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #264 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #264 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #264 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.109645 USDC on base for Northwind GPU, ~14s, quoted 2026-12-11T15:41:08.584Z |
| ✅ | Round · auction #264 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #257 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 180 (dashboard 180), 3 sealed entries |
| ✅ | Round · auction #257 | every bid stays sealed: only the winner and the price are public | 4/4 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #257 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #257 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #257 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #257 | vega "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #257 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #257 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #257 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000032311423392964 ETH on base for Baobab Compute, ~14s, quoted 2026-12-10T18:41:21.172Z |
| ✅ | Round · auction #257 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #252 | dashboard result = on-chain result | "8x H200 · 1 hour": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 600 (dashboard 600), 3 sealed entries |
| ✅ | Round · auction #252 | every bid stays sealed: only the winner and the price are public | 4/4 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #252 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #252 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #252 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #252 | vega "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #252 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #252 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #252 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.157079605920237 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-10T04:19:44.484Z |
| ✅ | Round · auction #252 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #245 | dashboard result = on-chain result | "8x L40S · 1 hour": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 220 (dashboard 220), 3 sealed entries |
| ✅ | Round · auction #245 | every bid stays sealed: only the winner and the price are public | 4/4 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #245 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #245 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #245 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #245 | vega "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #245 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #245 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #245 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.062444 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-09T07:19:44.357Z |
| ✅ | Round · auction #245 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #241 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #241 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #241 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #241 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #241 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #241 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #241 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #241 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #241 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #241 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #241 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #241 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #241 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #241 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #241 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #240 | dashboard result = on-chain result | "8x H100 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #240 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #240 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #240 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #240 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #240 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #240 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #240 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #240 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #240 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #240 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #240 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #240 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #240 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #240 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #239 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 180 (dashboard 180), 5 sealed entries |
| ✅ | Round · auction #239 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #239 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #239 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #239 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #239 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #239 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #239 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #239 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #239 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #239 | pool #1 submitted by quill: failed on Sepolia, as the dashboard says | Sepolia 0x65f735f0…11c4f3 status 0x0 — the entry did not count |
| ⚪ | Round · auction #239 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #239 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #239 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #232 | dashboard result = on-chain result | "8x H200 · 1 hour": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 500 (dashboard 500), 6 sealed entries |
| ✅ | Round · auction #232 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #232 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #232 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #232 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #232 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #232 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #232 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #232 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #232 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #232 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #232 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #232 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #232 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #232 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.05 wNEAR (= price 500 units) → 0.128217525782346 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-07T16:19:45.240Z |
| ✅ | Round · auction #232 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #231 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #231 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #231 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #231 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #231 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #231 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #231 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #231 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #231 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #231 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #231 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #231 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #231 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #231 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #231 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #228 | dashboard result = on-chain result | "4x A100 · 2 hours": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #228 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #228 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #228 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #228 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #228 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #228 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #228 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #228 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #228 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #228 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #228 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #228 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #228 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #228 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.072757 USDC on arb for Ember Compute, ~11s, quoted 2026-12-07T04:19:32.086Z |
| ✅ | Round · auction #228 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #227 | dashboard result = on-chain result | "8x H100 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 440 (dashboard 440), 5 sealed entries |
| ✅ | Round · auction #227 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #227 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #227 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #227 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #227 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #227 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #227 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #227 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #227 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #227 | pool #1 submitted by quill: failed on Sepolia, as the dashboard says | Sepolia 0x4e87d6d2…b6775c status 0x0 — the entry did not count |
| ⚪ | Round · auction #227 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #227 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #227 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #226 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #226 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #226 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #226 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #226 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #226 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #226 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #226 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #226 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #226 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #226 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #226 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #226 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #226 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #226 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #225 | dashboard result = on-chain result | "8x H200 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 600 (dashboard 600), 5 sealed entries |
| ✅ | Round · auction #225 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #225 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #225 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #225 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #225 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #225 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #225 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #225 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #225 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #225 | pool #1 submitted by quill: failed on Sepolia, as the dashboard says | Sepolia 0x66dedade…038879 status 0x0 — the entry did not count |
| ⚪ | Round · auction #225 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #225 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #225 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 5/5 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #224 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #224 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #224 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #224 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #224 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #224 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #224 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #224 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #224 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #224 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #224 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #224 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #224 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #224 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #224 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #223 | dashboard result = on-chain result | "4x A100 · 2 hours": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #223 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #223 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #223 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #223 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #223 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #223 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #223 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #223 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #223 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #223 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #223 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #223 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #223 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #223 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #221 | dashboard result = on-chain result | "8x H100 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #221 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #221 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #221 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #221 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #221 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #221 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #221 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #221 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #221 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #221 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #221 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #221 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #221 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #221 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #220 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #220 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #220 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #220 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #220 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #220 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #220 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #220 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #220 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #220 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #220 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #220 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #220 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #220 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #220 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #219 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #219 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #219 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #219 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #219 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #219 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #219 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #219 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #219 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #219 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #219 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #219 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #219 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #219 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #219 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #218 | dashboard result = on-chain result | "8x L40S · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #218 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #218 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #218 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #218 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #218 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #218 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #218 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #218 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #218 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #218 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #218 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #218 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #218 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #218 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #217 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #217 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #217 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #217 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #217 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #217 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #217 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #217 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #217 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #217 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #217 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #217 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #217 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #217 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #217 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #215 | dashboard result = on-chain result | "8x H100 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #215 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #215 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #215 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #215 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #215 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #215 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #215 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #215 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #215 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #215 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #215 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #215 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #215 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #215 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #214 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #214 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #214 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #214 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #214 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #214 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #214 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #214 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #214 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #214 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #214 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #214 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #214 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #214 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #214 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000034938237433703 ETH on base for Baobab Compute, ~14s, quoted 2026-12-05T10:19:32.762Z |
| ✅ | Round · auction #214 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #213 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #213 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #213 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #213 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #213 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #213 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #213 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #213 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #213 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #213 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #213 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #213 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #213 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #213 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #213 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #211 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #211 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #211 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #211 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #211 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #211 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #211 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #211 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #211 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #211 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #211 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #211 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #211 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #211 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #211 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #210 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #210 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #210 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #210 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #210 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #210 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #210 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #210 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #210 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #210 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #210 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #210 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #210 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #210 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #210 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.083417 USDC on arb for Ember Compute, ~11s, quoted 2026-12-04T22:19:44.308Z |
| ✅ | Round · auction #210 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #209 | dashboard result = on-chain result | "8x H100 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #209 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #209 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #209 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #209 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #209 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #209 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #209 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #209 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #209 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #209 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #209 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #209 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #209 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #209 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.138675 USDC on base for Northwind GPU, ~14s, quoted 2026-12-04T19:19:33.260Z |
| ✅ | Round · auction #209 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #208 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #208 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #208 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #208 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #208 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #208 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #208 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #208 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #208 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #208 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #208 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #208 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #208 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #208 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #208 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000036634485432148 ETH on base for Baobab Compute, ~14s, quoted 2026-12-04T16:19:56.494Z |
| ✅ | Round · auction #208 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #207 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #207 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #207 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #207 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #207 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #207 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #207 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #207 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #207 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #207 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #207 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #207 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #207 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #207 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #207 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.187598026401786 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-04T13:19:44.436Z |
| ✅ | Round · auction #207 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #206 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 5 sealed entries |
| ✅ | Round · auction #206 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #206 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #206 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #206 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #206 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #206 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #206 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #206 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #206 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #206 | pool #1 submitted by quill: failed on Sepolia, as the dashboard says | Sepolia 0xa9bb1524…c29028 status 0x0 — the entry did not count |
| ⚪ | Round · auction #206 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #206 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #206 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #205 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #205 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #205 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #205 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #205 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #205 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #205 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #205 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #205 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #205 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #205 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #205 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #205 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #205 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #205 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #203 | dashboard result = on-chain result | "8x H100 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 440 (dashboard 440), 5 sealed entries |
| ✅ | Round · auction #203 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #203 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #203 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #203 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #203 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #203 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #203 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #203 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #203 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #203 | pool #1 submitted by quill: failed on Sepolia, as the dashboard says | Sepolia 0x3546d476…4530dc status 0x0 — the entry did not count |
| ⚪ | Round · auction #203 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #203 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #203 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #202 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #202 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #202 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #202 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #202 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #202 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #202 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #202 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #202 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #202 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #202 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #202 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #202 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #202 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #202 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000037539575481097 ETH on base for Baobab Compute, ~14s, quoted 2026-12-03T22:20:09.592Z |
| ✅ | Round · auction #202 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #201 | dashboard result = on-chain result | "8x H200 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #201 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #201 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #201 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #201 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #201 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #201 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #201 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #201 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #201 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #201 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #201 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #201 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #201 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #201 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.191605011394797 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-03T19:19:45.186Z |
| ✅ | Round · auction #201 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #200 | dashboard result = on-chain result | "8x L40S · 1 hour": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 220 (dashboard 220), 5 sealed entries |
| ✅ | Round · auction #200 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #200 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #200 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #200 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #200 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #200 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #200 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #200 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #200 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #200 | pool #1 submitted by quill: failed on Sepolia, as the dashboard says | Sepolia 0x954f313b…331199 status 0x0 — the entry did not count |
| ⚪ | Round · auction #200 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #200 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #200 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.074952 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-03T16:19:33.023Z |
| ✅ | Round · auction #200 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #196 | dashboard result = on-chain result | "4x A100 · 2 hours": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #196 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #196 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #196 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #196 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #196 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #196 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #196 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #196 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #196 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #196 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #196 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #196 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #196 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #196 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.086208 USDC on arb for Ember Compute, ~11s, quoted 2026-12-03T04:19:32.755Z |
| ✅ | Round · auction #196 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #195 | dashboard result = on-chain result | "8x H100 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #195 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #195 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #195 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #195 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #195 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #195 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #195 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #195 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #195 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #195 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #195 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #195 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #195 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #195 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.134868 USDC on base for Northwind GPU, ~14s, quoted 2026-12-03T01:19:44.582Z |
| ✅ | Round · auction #195 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #194 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 180 (dashboard 180), 5 sealed entries |
| ✅ | Round · auction #194 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #194 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #194 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #194 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #194 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #194 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #194 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #194 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #194 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #194 | pool #1 submitted by quill: failed on Sepolia, as the dashboard says | Sepolia 0xa72b52e5…5b9478 status 0x0 — the entry did not count |
| ⚪ | Round · auction #194 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #194 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #194 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000034612851673795 ETH on base for Baobab Compute, ~14s, quoted 2026-12-02T22:19:45.039Z |
| ✅ | Round · auction #194 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #193 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #193 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #193 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #193 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #193 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #193 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #193 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #193 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #193 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #193 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #193 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #193 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #193 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #193 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #193 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.175964683035141 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-02T19:19:42.914Z |
| ✅ | Round · auction #193 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #192 | dashboard result = on-chain result | "8x L40S · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #192 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #192 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #192 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #192 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #192 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #192 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #192 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #192 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #192 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #192 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #192 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #192 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #192 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #192 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.067701 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-02T16:19:56.325Z |
| ✅ | Round · auction #192 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #191 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #191 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #191 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #191 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #191 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #191 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #191 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #191 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #191 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #191 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #191 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #191 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #191 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #191 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #191 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.081883 USDC on arb for Ember Compute, ~11s, quoted 2026-12-02T13:20:07.660Z |
| ✅ | Round · auction #191 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #190 | dashboard result = on-chain result | "8x H100 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #190 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #190 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #190 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #190 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #190 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #190 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #190 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #190 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #190 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #190 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #190 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #190 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #190 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #190 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.131659 USDC on base for Northwind GPU, ~14s, quoted 2026-12-02T10:19:33.227Z |
| ✅ | Round · auction #190 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #189 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #189 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #189 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #189 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #189 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #189 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #189 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #189 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #189 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #189 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #189 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #189 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #189 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #189 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #189 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000032826994856226 ETH on base for Baobab Compute, ~14s, quoted 2026-12-02T07:19:32.919Z |
| ✅ | Round · auction #189 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #188 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #188 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #188 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #188 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #188 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #188 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #188 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #188 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #188 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #188 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #188 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #188 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #188 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #188 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #188 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.176150496849327 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-02T04:19:45.372Z |
| ✅ | Round · auction #188 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #187 | dashboard result = on-chain result | "8x L40S · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #187 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #187 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #187 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #187 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #187 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #187 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #187 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #187 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #187 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #187 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #187 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #187 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #187 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #187 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.067768 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-02T01:19:45.332Z |
| ✅ | Round · auction #187 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #186 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #186 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #186 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #186 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #186 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #186 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #186 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #186 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #186 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #186 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #186 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #186 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #186 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #186 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #186 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.084813 USDC on arb for Ember Compute, ~11s, quoted 2026-12-01T22:19:33.267Z |
| ✅ | Round · auction #186 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #185 | dashboard result = on-chain result | "8x H100 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 440 (dashboard 440), 5 sealed entries |
| ✅ | Round · auction #185 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #185 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #185 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #185 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #185 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #185 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #185 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #185 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #185 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #185 | pool #1 submitted by quill: failed on Sepolia, as the dashboard says | Sepolia 0xaa89b067…dee0cf status 0x0 — the entry did not count |
| ⚪ | Round · auction #185 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #185 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #185 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.142008 USDC on base for Northwind GPU, ~14s, quoted 2026-12-01T19:19:57.316Z |
| ✅ | Round · auction #185 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #183 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #183 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #183 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #183 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #183 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #183 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #183 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #183 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #183 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #183 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #183 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #183 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #183 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #183 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #183 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000033589589554822 ETH on base for Baobab Compute, ~14s, quoted 2026-12-01T13:19:33.580Z |
| ✅ | Round · auction #183 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #182 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #182 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #182 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #182 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #182 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #182 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #182 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #182 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #182 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #182 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #182 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #182 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #182 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #182 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #182 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.187227397772415 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-01T10:19:58.935Z |
| ✅ | Round · auction #182 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 5/5 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #181 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #181 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #181 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #181 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #181 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #181 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #181 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #181 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #181 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #181 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #181 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #181 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #181 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #181 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #181 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.070886 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-01T07:19:45.347Z |
| ✅ | Round · auction #181 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 4/4 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #180 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #180 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #180 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #180 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #180 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #180 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #180 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #180 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #180 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #180 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #180 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #180 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #180 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #180 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #180 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.086152 USDC on arb for Ember Compute, ~11s, quoted 2026-12-01T04:19:45.581Z |
| ✅ | Round · auction #180 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #178 | dashboard result = on-chain result | "8x H100 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #178 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #178 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #178 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #178 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #178 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #178 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #178 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #178 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #178 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #178 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #178 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #178 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #178 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #178 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.131888 USDC on base for Northwind GPU, ~14s, quoted 2026-11-30T22:19:44.285Z |
| ✅ | Round · auction #178 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #177 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #177 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #177 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #177 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #177 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #177 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #177 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #177 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #177 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #177 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #177 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #177 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #177 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #177 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #177 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000032022922828513 ETH on base for Baobab Compute, ~14s, quoted 2026-11-30T19:19:34.104Z |
| ✅ | Round · auction #177 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #175 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #175 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #175 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #175 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #175 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #175 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #175 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #175 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #175 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #175 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #175 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #175 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #175 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #175 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #175 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.168386276613555 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-11-30T13:19:46.288Z |
| ✅ | Round · auction #175 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #174 | dashboard result = on-chain result | "8x L40S · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #174 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #174 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #174 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #174 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #174 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #174 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #174 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #174 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #174 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #174 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #174 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #174 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #174 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #174 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.065558 USDC on op for Tessera Cloud, ~15s, quoted 2026-11-30T10:19:32.756Z |
| ✅ | Round · auction #174 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #173 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #173 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #173 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #173 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #173 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #173 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #173 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #173 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #173 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #173 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #173 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #173 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #173 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #173 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #173 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.078478 USDC on arb for Ember Compute, ~11s, quoted 2026-11-30T07:19:44.760Z |
| ✅ | Round · auction #173 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #172 | dashboard result = on-chain result | "8x H100 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #172 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #172 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #172 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #172 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #172 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #172 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #172 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #172 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #172 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #172 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #172 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #172 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #172 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #172 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.128326 USDC on base for Northwind GPU, ~14s, quoted 2026-11-30T04:20:09.437Z |
| ✅ | Round · auction #172 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #171 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #171 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #171 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #171 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #171 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #171 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #171 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #171 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #171 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #171 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #171 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #171 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #171 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #171 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #171 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000031730058076855 ETH on base for Baobab Compute, ~14s, quoted 2026-11-30T01:19:44.405Z |
| ✅ | Round · auction #171 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #170 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #170 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #170 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #170 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #170 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #170 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #170 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #170 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #170 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #170 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #170 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #170 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #170 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #170 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #170 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.164731938267897 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-11-29T22:19:32.899Z |
| ✅ | Round · auction #170 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #169 | dashboard result = on-chain result | "8x L40S · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #169 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #169 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #169 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #169 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #169 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #169 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #169 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #169 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #169 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #169 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #169 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #169 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #169 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #169 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.065392 USDC on op for Tessera Cloud, ~15s, quoted 2026-11-29T19:19:32.329Z |
| ✅ | Round · auction #169 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #168 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #168 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #168 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #168 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #168 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #168 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #168 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #168 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #168 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #168 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #168 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #168 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #168 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #168 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #168 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.077166 USDC on arb for Ember Compute, ~11s, quoted 2026-11-29T16:19:32.708Z |
| ✅ | Round · auction #168 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #166 | dashboard result = on-chain result | "8x H100 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #166 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #166 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #166 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #166 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #166 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #166 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #166 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #166 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #166 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #166 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #166 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #166 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #166 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #166 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.123106 USDC on base for Northwind GPU, ~14s, quoted 2026-11-29T10:19:33.237Z |
| ✅ | Round · auction #166 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #164 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #164 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #164 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #164 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #164 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #164 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #164 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #164 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #164 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #164 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #164 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #164 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #164 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #164 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #164 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000031403899487672 ETH on base for Baobab Compute, ~14s, quoted 2026-11-29T04:19:20.008Z |
| ✅ | Round · auction #164 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #160 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #160 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #160 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #160 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #160 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #160 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #160 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #160 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #160 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #160 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #160 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #160 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #160 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #160 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #160 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.166615051384782 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-11-28T16:19:32.630Z |
| ✅ | Round · auction #160 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #159 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #159 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #159 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #159 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #159 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #159 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #159 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #159 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #159 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #159 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #159 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #159 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #159 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #159 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #159 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.064529 USDC on op for Tessera Cloud, ~15s, quoted 2026-11-28T13:20:32.511Z |
| ✅ | Round · auction #159 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #158 | dashboard result = on-chain result | "4x A100 · 2 hours": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #158 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #158 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #158 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #158 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #158 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #158 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #158 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #158 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #158 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #158 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #158 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #158 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #158 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #158 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.078199 USDC on arb for Ember Compute, ~11s, quoted 2026-11-28T10:19:32.722Z |
| ✅ | Round · auction #158 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #157 | dashboard result = on-chain result | "8x H100 · 1 hour": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 440 (dashboard 440), 5 sealed entries |
| ✅ | Round · auction #157 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #157 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #157 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #157 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #157 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #157 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #157 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #157 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #157 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #157 | pool #1 submitted by quill: failed on Sepolia, as the dashboard says | Sepolia 0x72a24bb3…89425a status 0x0 — the entry did not count |
| ⚪ | Round · auction #157 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #157 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #157 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.130959 USDC on base for Northwind GPU, ~14s, quoted 2026-11-28T07:19:20.371Z |
| ✅ | Round · auction #157 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #156 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #156 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #156 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #156 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #156 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #156 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #156 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #156 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #156 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #156 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #156 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #156 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #156 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #156 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #156 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000032380097929282 ETH on base for Baobab Compute, ~14s, quoted 2026-11-28T04:19:21.127Z |
| ✅ | Round · auction #156 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #155 | dashboard result = on-chain result | "8x H200 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #155 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #155 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #155 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #155 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #155 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #155 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #155 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #155 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #155 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #155 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #155 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #155 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #155 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #155 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.172100554899273 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-11-28T01:19:21.066Z |
| ✅ | Round · auction #155 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #151 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #151 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #151 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #151 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #151 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #151 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #151 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #151 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #151 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #151 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #151 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #151 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #151 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #151 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #151 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.067551 USDC on op for Tessera Cloud, ~15s, quoted 2026-11-27T13:19:21.089Z |
| ✅ | Round · auction #151 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #150 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #150 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #150 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #150 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #150 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #150 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #150 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #150 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #150 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #150 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #150 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #150 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #150 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #150 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #150 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.081412 USDC on arb for Ember Compute, ~11s, quoted 2026-11-27T10:19:32.769Z |
| ✅ | Round · auction #150 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #149 | dashboard result = on-chain result | "8x H100 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #149 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #149 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #149 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #149 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #149 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #149 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #149 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #149 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #149 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #149 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #149 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #149 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #149 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #149 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.133857 USDC on base for Northwind GPU, ~14s, quoted 2026-11-27T07:19:32.750Z |
| ✅ | Round · auction #149 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #148 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #148 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #148 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #148 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #148 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #148 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #148 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #148 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #148 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #148 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #148 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #148 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #148 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #148 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #148 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000031653229318835 ETH on base for Baobab Compute, ~14s, quoted 2026-11-27T04:19:31.937Z |
| ✅ | Round · auction #148 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #147 | dashboard result = on-chain result | "8x H200 · 1 hour": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #147 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #147 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #147 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #147 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #147 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #147 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #147 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #147 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #147 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #147 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #147 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #147 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #147 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #147 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.174089561910264 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-11-27T01:19:20.673Z |
| ✅ | Round · auction #147 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #146 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #146 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #146 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #146 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #146 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #146 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #146 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #146 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #146 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #146 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #146 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #146 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #146 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #146 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #146 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.066884 USDC on op for Tessera Cloud, ~15s, quoted 2026-11-26T22:19:32.902Z |
| ✅ | Round · auction #146 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #145 | dashboard result = on-chain result | "4x A100 · 2 hours": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #145 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #145 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #145 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #145 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #145 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #145 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #145 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #145 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #145 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #145 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #145 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #145 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #145 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #145 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.080855 USDC on arb for Ember Compute, ~11s, quoted 2026-11-26T19:19:21.040Z |
| ✅ | Round · auction #145 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #144 | dashboard result = on-chain result | "8x H100 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #144 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #144 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #144 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #144 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #144 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #144 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #144 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #144 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #144 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #144 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #144 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #144 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #144 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #144 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.132679 USDC on base for Northwind GPU, ~14s, quoted 2026-11-26T16:19:21.274Z |
| ✅ | Round · auction #144 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #142 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #142 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #142 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #142 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #142 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #142 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #142 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #142 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #142 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #142 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #142 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #142 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #142 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #142 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #142 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000031710342791194 ETH on base for Baobab Compute, ~14s, quoted 2026-11-26T10:19:42.711Z |
| ✅ | Round · auction #142 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #141 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 5 sealed entries |
| ✅ | Round · auction #141 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #141 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #141 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #141 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #141 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #141 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #141 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #141 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #141 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #141 | pool #1 submitted by quill: failed on Sepolia, as the dashboard says | Sepolia 0x4cb5698d…e8bb44 status 0x0 — the entry did not count |
| ⚪ | Round · auction #141 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #141 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #141 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.173632826367 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-11-26T07:19:45.472Z |
| ✅ | Round · auction #141 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #140 | dashboard result = on-chain result | "8x L40S · 1 hour": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #140 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #140 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #140 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #140 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #140 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #140 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #140 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #140 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #140 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #140 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #140 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #140 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #140 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #140 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.066385 USDC on op for Tessera Cloud, ~15s, quoted 2026-11-26T04:19:20.564Z |
| ✅ | Round · auction #140 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 5/5 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #139 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #139 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #139 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #139 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #139 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #139 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #139 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #139 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #139 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #139 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #139 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #139 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #139 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #139 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #139 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.08099 USDC on arb for Ember Compute, ~11s, quoted 2026-11-26T01:19:21.586Z |
| ✅ | Round · auction #139 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #138 | dashboard result = on-chain result | "8x H100 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #138 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #138 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #138 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #138 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #138 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #138 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #138 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #138 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #138 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #138 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #138 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #138 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #138 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #138 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.130965 USDC on base for Northwind GPU, ~14s, quoted 2026-11-25T22:19:33.548Z |
| ✅ | Round · auction #138 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #137 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #137 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #137 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #137 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #137 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #137 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #137 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #137 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #137 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #137 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #137 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #137 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #137 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #137 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #137 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000030290987567092 ETH on base for Baobab Compute, ~14s, quoted 2026-11-25T19:19:45.005Z |
| ✅ | Round · auction #137 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 4/4 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #136 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #136 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #136 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #136 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #136 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #136 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #136 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #136 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #136 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #136 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #136 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #136 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #136 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #136 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #136 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.153505846494 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-11-25T16:19:21.200Z |
| ✅ | Round · auction #136 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 5/5 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #135 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 5 sealed entries |
| ✅ | Round · auction #135 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #135 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #135 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #135 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #135 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #135 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #135 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #135 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #135 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #135 | pool #1 submitted by quill: failed on Sepolia, as the dashboard says | Sepolia 0xf8a1ca14…565828 status 0x0 — the entry did not count |
| ⚪ | Round · auction #135 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #135 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #135 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.060873 USDC on op for Tessera Cloud, ~15s, quoted 2026-11-25T13:19:32.114Z |
| ✅ | Round · auction #135 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #134 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #134 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #134 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #134 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #134 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #134 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #134 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #134 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #134 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #134 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #134 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #134 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #134 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #134 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #134 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.073939 USDC on arb for Ember Compute, ~11s, quoted 2026-11-25T10:19:20.153Z |
| ✅ | Round · auction #134 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #133 | dashboard result = on-chain result | "8x H100 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #133 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #133 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #133 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #133 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #133 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #133 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #133 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #133 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #133 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #133 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #133 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #133 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #133 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #133 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.122034 USDC on base for Northwind GPU, ~14s, quoted 2026-11-25T07:19:20.589Z |
| ✅ | Round · auction #133 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #132 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #132 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #132 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #132 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #132 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #132 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #132 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #132 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #132 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #132 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #132 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #132 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #132 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #132 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #132 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000030294831150658 ETH on base for Baobab Compute, ~14s, quoted 2026-11-25T04:19:20.856Z |
| ✅ | Round · auction #132 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #130 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #130 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #130 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #130 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #130 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #130 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #130 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #130 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #130 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #130 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #130 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #130 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #130 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #130 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #130 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.161278838721 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-11-24T22:19:33.410Z |
| ✅ | Round · auction #130 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #129 | dashboard result = on-chain result | "8x L40S · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #129 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #129 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #129 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #129 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #129 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #129 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #129 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #129 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #129 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #129 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #129 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #129 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #129 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #129 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.062089 USDC on op for Tessera Cloud, ~15s, quoted 2026-11-24T19:19:34.841Z |
| ✅ | Round · auction #129 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #128 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #128 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #128 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #128 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #128 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #128 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #128 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #128 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #128 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #128 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #128 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #128 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #128 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #128 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #128 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.072732 USDC on arb for Ember Compute, ~11s, quoted 2026-11-24T16:19:22.186Z |
| ✅ | Round · auction #128 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #127 | dashboard result = on-chain result | "8x H100 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #127 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #127 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #127 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #127 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #127 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #127 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #127 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #127 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #127 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #127 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #127 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #127 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #127 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #127 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.123418 USDC on base for Northwind GPU, ~14s, quoted 2026-11-24T13:19:31.434Z |
| ✅ | Round · auction #127 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #126 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #126 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #126 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #126 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #126 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #126 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #126 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #126 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #126 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #126 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #126 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #126 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #126 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #126 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #126 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000030712222485312 ETH on base for Baobab Compute, ~14s, quoted 2026-11-24T10:19:34.621Z |
| ✅ | Round · auction #126 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #125 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #125 | pool #1 members are the named agents | quill + vega = 0x28650C80…e7a89d, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #125 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #125 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #125 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #125 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #125 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #125 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #125 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #125 | orion "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #125 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #125 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #125 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #125 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #125 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.171047828952 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-11-24T07:19:19.654Z |
| ✅ | Round · auction #125 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #124 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #124 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #124 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #124 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #124 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #124 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #124 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #124 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #124 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #124 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #124 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #124 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #124 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #124 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #124 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.065182 USDC on op for Tessera Cloud, ~15s, quoted 2026-11-24T04:19:21.116Z |
| ✅ | Round · auction #124 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #123 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #123 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #123 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #123 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #123 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #123 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #123 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #123 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #123 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #123 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #123 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #123 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #123 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #123 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #123 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.078563 USDC on arb for Ember Compute, ~11s, quoted 2026-11-24T01:19:33.386Z |
| ✅ | Round · auction #123 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #122 | dashboard result = on-chain result | "8x H100 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #122 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #122 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #122 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #122 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #122 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #122 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #122 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #122 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #122 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #122 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #122 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #122 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #122 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #122 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.12742 USDC on base for Northwind GPU, ~14s, quoted 2026-11-23T22:19:23.293Z |
| ✅ | Round · auction #122 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #121 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #121 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #121 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #121 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #121 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #121 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #121 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #121 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #121 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #121 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #121 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #121 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #121 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #121 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #121 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000031013212612559 ETH on base for Baobab Compute, ~14s, quoted 2026-11-23T19:19:21.674Z |
| ✅ | Round · auction #121 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 5/5 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #118 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #118 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #118 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #118 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #118 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #118 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #118 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #118 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #118 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #118 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #118 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #118 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #118 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #118 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #118 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.169506523527292075 USDT on bsc for Kestrel Labs, ~13s, quoted 2026-11-23T10:19:34.047Z |
| ✅ | Round · auction #118 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #117 | dashboard result = on-chain result | "8x L40S · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #117 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #117 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #117 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #117 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #117 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #117 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #117 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #117 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #117 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #117 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #117 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #117 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #117 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #117 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.065549 USDC on op for Tessera Cloud, ~15s, quoted 2026-11-23T07:19:20.133Z |
| ✅ | Round · auction #117 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #116 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #116 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #116 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #116 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #116 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #116 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #116 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #116 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #116 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #116 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #116 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #116 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #116 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #116 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #116 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.078396 USDC on arb for Ember Compute, ~11s, quoted 2026-11-23T04:19:22.086Z |
| ✅ | Round · auction #116 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #115 | dashboard result = on-chain result | "8x H100 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #115 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #115 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #115 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #115 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #115 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #115 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #115 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #115 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #115 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #115 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #115 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #115 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #115 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #115 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.128114 USDC on base for Northwind GPU, ~14s, quoted 2026-11-23T01:19:20.458Z |
| ✅ | Round · auction #115 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #114 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #114 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #114 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #114 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #114 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #114 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #114 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #114 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #114 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #114 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #114 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #114 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #114 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #114 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #114 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000030649990373119 ETH on base for Baobab Compute, ~14s, quoted 2026-11-22T22:19:21.451Z |
| ✅ | Round · auction #114 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
