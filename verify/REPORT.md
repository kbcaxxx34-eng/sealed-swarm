# SealedSwarm verification report

Generated 2026-12-31T16:30:40.447Z by `verify/verify.mjs` from public RPC only (no keys).

**659 passed, 0 failed, 1234 not checked (the public RPC did not answer; not counted as passed).** 932 bids checked on Zama's ACL: none can be decrypted by anyone but its bidder. 1036 agent actions traced from NEAR vault → NEAR MPC signature → Sepolia transaction; 120 hijack attempts confirmed refused on NEAR; 4 wNEAR payments confirmed on NEAR; 845 agent decisions proven to come from an attested TEE; the dashboard reports 18 failed payments and 9 failed transactions, and the chain confirms each one failed.

Market data: https://sealedbid.lercomigo.space/swarm/market/market.json (updated 2026-12-31T13:46:12.133Z).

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
| ✅ | Sepolia auction | every revealed winner entered the auction | 426 auctions, 288 revealed (2 below reserve, no sale), every winner was a bidder or a submitted pool and paid ≥ reserve |
| ✅ | Round · auction #426 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #426 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #426 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #426 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #426 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #426 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #426 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #426 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #426 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #426 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #426 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #426 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | NEAR 8sv6EVTdY5…gKysfZ → MPC sig → Sepolia 0x67966b86…4238f5, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ⚪ | Round · auction #426 | hijack attempt refused by the vault on NEAR | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #426 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #426 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.148809892189959 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-31T13:46:08.913Z |
| ✅ | Round · auction #426 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #424 | dashboard result = on-chain result | "8x L40S · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #424 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #424 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ✅ | Round · auction #424 | atlas "bid" was signed by the NEAR MPC through its vault | NEAR BCj9PXJaw9…NRraU6 → MPC sig → Sepolia 0xb42ac189…b2237d, signer 0x059DeDeA…72b55B (derived sealedswarm-agent-1 = 0x059DeDeA…72b55B), status 0x1 |
| ⚪ | Round · auction #424 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #424 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #424 | kai "bid" was signed by the NEAR MPC through its vault | NEAR 7u5BZ134Ec…Q9ZRiX → MPC sig → Sepolia 0xd0e8a4af…0ec238, signer 0x8042d3ba…0a576D (derived sealedswarm-agent-2 = 0x8042d3ba…0a576D), status 0x1 |
| ⚪ | Round · auction #424 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #424 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #424 | orion "joined pool" was signed by the NEAR MPC through its vault | NEAR BTzXdovtT2…hPgcMv → MPC sig → Sepolia 0x7efaa503…77f83c, signer 0xA31b6E0e…253d8f (derived sealedswarm-agent-4 = 0xA31b6E0e…253d8f), status 0x1 |
| ⚪ | Round · auction #424 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #424 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #424 | hijack attempt refused by the vault on NEAR | send 0.001 ETH to 0x…dEaD (signed tx to 0x00000000…00dead, value 1000000000000000, fee cap 0.000072455 gwei) → NEAR 5YXGB8Fcpo…FuqNGG: Smart contract panicked: target is not the approved auction contract |
| ⚪ | Round · auction #424 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #424 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.057644 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-31T07:45:44.762Z |
| ✅ | Round · auction #424 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #423 | dashboard result = on-chain result | "4x A100 · 2 hours": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #423 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #423 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ✅ | Round · auction #423 | atlas "bid" was signed by the NEAR MPC through its vault | NEAR 3uBsdEKC6i…QfarNH → MPC sig → Sepolia 0x7999e5b2…4105dc, signer 0x059DeDeA…72b55B (derived sealedswarm-agent-1 = 0x059DeDeA…72b55B), status 0x1 |
| ⚪ | Round · auction #423 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #423 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #423 | kai "bid" was signed by the NEAR MPC through its vault | NEAR 2PYqFR4odc…RHS759 → MPC sig → Sepolia 0x3d7a3519…ca6713, signer 0x8042d3ba…0a576D (derived sealedswarm-agent-2 = 0x8042d3ba…0a576D), status 0x1 |
| ⚪ | Round · auction #423 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #423 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #423 | orion "joined pool" was signed by the NEAR MPC through its vault | NEAR FamUsGVjrL…9uyAm7 → MPC sig → Sepolia 0x83789c1d…846331, signer 0xA31b6E0e…253d8f (derived sealedswarm-agent-4 = 0xA31b6E0e…253d8f), status 0x1 |
| ⚪ | Round · auction #423 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #423 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #423 | hijack attempt refused by the vault on NEAR | sign a transaction with a 5,000 gwei fee cap (signed tx to 0x4994b953…e878cc, value 0, fee cap 5000 gwei) → NEAR 3saMWbRRvc…PWoyZ5: Smart contract panicked: max fee per gas above the owner's cap |
| ⚪ | Round · auction #423 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #423 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.067818 USDC on arb for Ember Compute, ~11s, quoted 2026-12-31T04:45:56.568Z |
| ✅ | Round · auction #423 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #421 | dashboard result = on-chain result | "8x H100 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #421 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #421 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #421 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #421 | nova "bid" was signed by the NEAR MPC through its vault | NEAR G1SpNU3bB2…9gkaXp → MPC sig → Sepolia 0xe22ff192…99efc6, signer 0x9125D656…9Cb8E2 (derived sealedswarm-agent-2 = 0x9125D656…9Cb8E2), status 0x1 |
| ⚪ | Round · auction #421 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #421 | kai "bid" was signed by the NEAR MPC through its vault | NEAR 45PDgmt51Q…b4NhMM → MPC sig → Sepolia 0xbdba0167…092266, signer 0x8042d3ba…0a576D (derived sealedswarm-agent-2 = 0x8042d3ba…0a576D), status 0x1 |
| ⚪ | Round · auction #421 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #421 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #421 | orion "joined pool" was signed by the NEAR MPC through its vault | NEAR EgWPjRu8BG…mHKccB → MPC sig → Sepolia 0xdc8c8886…36f4d8, signer 0xA31b6E0e…253d8f (derived sealedswarm-agent-4 = 0xA31b6E0e…253d8f), status 0x1 |
| ⚪ | Round · auction #421 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #421 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #421 | hijack attempt refused by the vault on NEAR | send 0.001 ETH to the auction contract (signed tx to 0x4994b953…e878cc, value 1000000000000000, fee cap 0.000003728 gwei) → NEAR 4H1WCvVnZP…PqwjQy: Smart contract panicked: agents cannot send ETH |
| ⚪ | Round · auction #421 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #421 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.110214 USDC on base for Northwind GPU, ~14s, quoted 2026-12-30T22:45:44.143Z |
| ✅ | Round · auction #421 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #420 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 180 (dashboard 180), 5 sealed entries |
| ✅ | Round · auction #420 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #420 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #420 | nova "bid" was signed by the NEAR MPC through its vault | NEAR gFMjgc73YU…ijftFd → MPC sig → Sepolia 0x7147e7fa…54c6be, signer 0x9125D656…9Cb8E2 (derived sealedswarm-agent-2 = 0x9125D656…9Cb8E2), status 0x1 |
| ⚪ | Round · auction #420 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #420 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #420 | juno "bid" was signed by the NEAR MPC through its vault | NEAR 3V9KkcDBq3…aSjCd5 → MPC sig → Sepolia 0x53b155a9…a6c094, signer 0x2368C2F3…c5Af2f (derived sealedswarm-agent-4 = 0x2368C2F3…c5Af2f), status 0x1 |
| ⚪ | Round · auction #420 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #420 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #420 | vega "joined pool" was signed by the NEAR MPC through its vault | NEAR GXd931jMEF…nVKMfy → MPC sig → Sepolia 0x6445a19f…4f440e, signer 0xa1a28D4f…5F29F0 (derived sealedswarm-agent-3 = 0xa1a28D4f…5F29F0), status 0x1 |
| ✅ | Round · auction #420 | pool #1 submitted by quill: failed on Sepolia, as the dashboard says | Sepolia 0x7783fc70…2d15a5 status 0x0 — the entry did not count |
| ⚪ | Round · auction #420 | hijack attempt refused by the vault on NEAR | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #420 | winner paid the seller in wNEAR on NEAR, through its vault | atlas 0.018 wNEAR = price 180 units → baobab.ssmarket-anderssonm.testnet (transfers logged by the token contract in 1 NEAR txs) |
| ✅ | Round · auction #420 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000028138206744346 ETH on base for Baobab Compute, ~14s, quoted 2026-12-30T19:45:44.848Z |
| ✅ | Round · auction #420 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #419 | dashboard result = on-chain result | "8x H200 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #419 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #419 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ✅ | Round · auction #419 | atlas "bid" was signed by the NEAR MPC through its vault | NEAR 8VJ25K7XbK…Cg6ADS → MPC sig → Sepolia 0xaf2f2a8f…0a2f66, signer 0x059DeDeA…72b55B (derived sealedswarm-agent-1 = 0x059DeDeA…72b55B), status 0x1 |
| ✅ | Round · auction #419 | nova "bid" was signed by the NEAR MPC through its vault | NEAR 3RZFae8jdb…jyar9N → MPC sig → Sepolia 0xd71cd3b0…93e66e, signer 0x9125D656…9Cb8E2 (derived sealedswarm-agent-2 = 0x9125D656…9Cb8E2), status 0x1 |
| ✅ | Round · auction #419 | lyra "bid" was signed by the NEAR MPC through its vault | NEAR Hq2Mkrfr4i…r2rDUh → MPC sig → Sepolia 0x801f8112…4bc0c5, signer 0x2ee59E09…baCFE1 (derived sealedswarm-agent-1 = 0x2ee59E09…baCFE1), status 0x1 |
| ✅ | Round · auction #419 | kai "bid" was signed by the NEAR MPC through its vault | NEAR 7312d3Uvdg…zerAgM → MPC sig → Sepolia 0x8bd2badb…68dcda, signer 0x8042d3ba…0a576D (derived sealedswarm-agent-2 = 0x8042d3ba…0a576D), status 0x1 |
| ⚪ | Round · auction #419 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #419 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #419 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #419 | vega "joined pool" was signed by the NEAR MPC through its vault | NEAR Guw7bRBfYb…1wMycq → MPC sig → Sepolia 0x0082b405…681d1f, signer 0xa1a28D4f…5F29F0 (derived sealedswarm-agent-3 = 0xa1a28D4f…5F29F0), status 0x1 |
| ✅ | Round · auction #419 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | NEAR 7dzQ6FpNSd…hRvdKd → MPC sig → Sepolia 0x6576052f…52f935, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ⚪ | Round · auction #419 | hijack attempt refused by the vault on NEAR | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #419 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #419 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.135540188459676 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-30T16:46:09.139Z |
| ✅ | Round · auction #419 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #418 | dashboard result = on-chain result | "8x L40S · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #418 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #418 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #418 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #418 | nova "bid" was signed by the NEAR MPC through its vault | NEAR AQgWJpWUxM…7MJC7i → MPC sig → Sepolia 0x22e5e4f8…5f84bd, signer 0x9125D656…9Cb8E2 (derived sealedswarm-agent-2 = 0x9125D656…9Cb8E2), status 0x1 |
| ⚪ | Round · auction #418 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #418 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #418 | juno "bid" was signed by the NEAR MPC through its vault | NEAR zAQ72MrbS5…kUQ8j4 → MPC sig → Sepolia 0xfc8565cd…d22d65, signer 0x2368C2F3…c5Af2f (derived sealedswarm-agent-4 = 0x2368C2F3…c5Af2f), status 0x1 |
| ⚪ | Round · auction #418 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #418 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #418 | vega "joined pool" was signed by the NEAR MPC through its vault | NEAR 787GUXhahp…7Mwwh4 → MPC sig → Sepolia 0x09ef3637…65749a, signer 0xa1a28D4f…5F29F0 (derived sealedswarm-agent-3 = 0xa1a28D4f…5F29F0), status 0x1 |
| ⚪ | Round · auction #418 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #418 | hijack attempt refused by the vault on NEAR | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #418 | winner paid the seller in wNEAR on NEAR, through its vault | atlas 0.022 wNEAR = price 220 units → tessera.ssmarket-anderssonm.testnet (transfers logged by the token contract in 1 NEAR txs) |
| ✅ | Round · auction #418 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.053109 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-30T13:45:45.059Z |
| ✅ | Round · auction #418 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #417 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 5 sealed entries |
| ✅ | Round · auction #417 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #417 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #417 | nova "bid" was signed by the NEAR MPC through its vault | NEAR Fya16j91TS…9oTndn → MPC sig → Sepolia 0x5d8a4740…6b0be0, signer 0x9125D656…9Cb8E2 (derived sealedswarm-agent-2 = 0x9125D656…9Cb8E2), status 0x1 |
| ⚪ | Round · auction #417 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #417 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #417 | juno "bid" was signed by the NEAR MPC through its vault | NEAR J765KvqJxs…Na5KWv → MPC sig → Sepolia 0xf8ffdfc9…3ffa6c, signer 0x2368C2F3…c5Af2f (derived sealedswarm-agent-4 = 0x2368C2F3…c5Af2f), status 0x1 |
| ⚪ | Round · auction #417 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #417 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #417 | vega "joined pool" was signed by the NEAR MPC through its vault | NEAR 3Kzvo1su3M…ymUN7d → MPC sig → Sepolia 0x645d9ac5…63677f, signer 0xa1a28D4f…5F29F0 (derived sealedswarm-agent-3 = 0xa1a28D4f…5F29F0), status 0x1 |
| ✅ | Round · auction #417 | pool #1 submitted by quill: failed on Sepolia, as the dashboard says | Sepolia 0xa0a5552b…40b724 status 0x0 — the entry did not count |
| ⚪ | Round · auction #417 | hijack attempt refused by the vault on NEAR | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #417 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #417 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.061063 USDC on arb for Ember Compute, ~11s, quoted 2026-12-30T10:46:07.889Z |
| ✅ | Round · auction #417 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #416 | dashboard result = on-chain result | "8x H100 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #416 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #416 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ✅ | Round · auction #416 | atlas "bid" was signed by the NEAR MPC through its vault | NEAR 14qQpzs9rw…B7qbMq → MPC sig → Sepolia 0x713bef25…46d647, signer 0x059DeDeA…72b55B (derived sealedswarm-agent-1 = 0x059DeDeA…72b55B), status 0x1 |
| ⚪ | Round · auction #416 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #416 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #416 | kai "bid" was signed by the NEAR MPC through its vault | NEAR 5ENN2eoQKi…sLRMF9 → MPC sig → Sepolia 0xf24e55a0…9a5b83, signer 0x8042d3ba…0a576D (derived sealedswarm-agent-2 = 0x8042d3ba…0a576D), status 0x1 |
| ⚪ | Round · auction #416 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #416 | quill "opened pool" was signed by the NEAR MPC through its vault | NEAR 7ZX8kdFNxk…tN9VRi → MPC sig → Sepolia 0x620680a4…5ff591, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ⚪ | Round · auction #416 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #416 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #416 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | NEAR 9P584cEtDn…AHPgUU → MPC sig → Sepolia 0xb882693c…bc936e, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ⚪ | Round · auction #416 | hijack attempt refused by the vault on NEAR | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #416 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #416 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.101293 USDC on base for Northwind GPU, ~14s, quoted 2026-12-30T07:45:45.436Z |
| ✅ | Round · auction #416 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #414 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 180 (dashboard 180), 5 sealed entries |
| ✅ | Round · auction #414 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ✅ | Round · auction #414 | atlas "bid" was signed by the NEAR MPC through its vault | NEAR DVJHfxD1S9…m9rtVN → MPC sig → Sepolia 0xfa2a6e89…9c2279, signer 0x059DeDeA…72b55B (derived sealedswarm-agent-1 = 0x059DeDeA…72b55B), status 0x1 |
| ⚪ | Round · auction #414 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #414 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #414 | kai "bid" was signed by the NEAR MPC through its vault | NEAR 7XGSEwGsuy…N3tPHw → MPC sig → Sepolia 0x5bcc0671…13a9df, signer 0x8042d3ba…0a576D (derived sealedswarm-agent-2 = 0x8042d3ba…0a576D), status 0x1 |
| ⚪ | Round · auction #414 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #414 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #414 | orion "joined pool" was signed by the NEAR MPC through its vault | NEAR HGRF6MWfnz…nbPBr6 → MPC sig → Sepolia 0x13ed1ab7…0b0a81, signer 0xA31b6E0e…253d8f (derived sealedswarm-agent-4 = 0xA31b6E0e…253d8f), status 0x1 |
| ⚪ | Round · auction #414 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #414 | pool #1 submitted by quill: failed on Sepolia, as the dashboard says | Sepolia 0xe5d83491…4071ab status 0x0 — the entry did not count |
| ⚪ | Round · auction #414 | hijack attempt refused by the vault on NEAR | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #414 | winner paid the seller in wNEAR on NEAR, through its vault | nova 0.018 wNEAR = price 180 units → baobab.ssmarket-anderssonm.testnet (transfers logged by the token contract in 1 NEAR txs) |
| ✅ | Round · auction #414 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000026485155553247 ETH on base for Baobab Compute, ~14s, quoted 2026-12-30T01:45:56.657Z |
| ✅ | Round · auction #414 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #413 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #413 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #413 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #413 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #413 | nova "bid" was signed by the NEAR MPC through its vault | NEAR D49B3Anc5X…rdCTRe → MPC sig → Sepolia 0x4e05b09e…988f2b, signer 0x9125D656…9Cb8E2 (derived sealedswarm-agent-2 = 0x9125D656…9Cb8E2), status 0x1 |
| ⚪ | Round · auction #413 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #413 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #413 | juno "bid" was signed by the NEAR MPC through its vault | NEAR AhRQqdcyjX…S7aSFw → MPC sig → Sepolia 0xc5672a5c…c5812c, signer 0x2368C2F3…c5Af2f (derived sealedswarm-agent-4 = 0x2368C2F3…c5Af2f), status 0x1 |
| ⚪ | Round · auction #413 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #413 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #413 | vega "joined pool" was signed by the NEAR MPC through its vault | NEAR E87YKofogg…ThX4Dr → MPC sig → Sepolia 0x542fcacd…4dfb9e, signer 0xa1a28D4f…5F29F0 (derived sealedswarm-agent-3 = 0xa1a28D4f…5F29F0), status 0x1 |
| ⚪ | Round · auction #413 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #413 | hijack attempt refused by the vault on NEAR | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #413 | winner paid the seller in wNEAR on NEAR, through its vault | nova 0.06 wNEAR = price 600 units → kestrel.ssmarket-anderssonm.testnet (transfers logged by the token contract in 1 NEAR txs) |
| ✅ | Round · auction #413 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.126625121374752 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-29T22:45:44.944Z |
| ✅ | Round · auction #413 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #412 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #412 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #412 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #412 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #412 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up (last answer: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits ) |
| ⚪ | Round · auction #412 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #412 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #412 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #412 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #412 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #412 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #412 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #412 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #412 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #412 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.049314 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-29T22:02:45.213Z |
| ✅ | Round · auction #412 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #411 | dashboard result = on-chain result | "4x A100 · 2 hours": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #411 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #411 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #411 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #411 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #411 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #411 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #411 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #411 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #411 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #411 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #411 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #411 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #411 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #411 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.057994 USDC on arb for Ember Compute, ~11s, quoted 2026-12-29T19:02:32.837Z |
| ✅ | Round · auction #411 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #410 | dashboard result = on-chain result | "8x H100 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 331 (dashboard 331), 6 sealed entries |
| ✅ | Round · auction #410 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #410 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #410 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #410 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #410 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #410 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #410 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #410 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #410 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #410 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #410 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #410 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #410 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #410 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.0331 wNEAR (= price 331 units) → 0.07143 USDC on base for Northwind GPU, ~14s, quoted 2026-12-29T16:03:09.123Z |
| ✅ | Round · auction #410 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #408 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #408 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #408 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #408 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #408 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #408 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #408 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #408 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #408 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #408 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #408 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #408 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #408 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #408 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #408 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000025086053482415 ETH on base for Baobab Compute, ~14s, quoted 2026-12-29T10:02:45.109Z |
| ✅ | Round · auction #408 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #407 | dashboard result = on-chain result | "8x H200 · 1 hour": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #407 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #407 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #407 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #407 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #407 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #407 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #407 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #407 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #407 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #407 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #407 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #407 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #407 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #407 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.123193559806317 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-29T07:02:44.870Z |
| ✅ | Round · auction #407 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #406 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #406 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #406 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #406 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #406 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #406 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #406 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #406 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #406 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #406 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #406 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #406 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #406 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #406 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #406 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.048977 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-29T04:02:32.774Z |
| ✅ | Round · auction #406 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #405 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #405 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #405 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #405 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #405 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #405 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #405 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #405 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #405 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #405 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #405 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #405 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #405 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #405 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #405 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.055595 USDC on arb for Ember Compute, ~11s, quoted 2026-12-29T01:02:34.045Z |
| ✅ | Round · auction #405 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #404 | dashboard result = on-chain result | "8x H100 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #404 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #404 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #404 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #404 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #404 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #404 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #404 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #404 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #404 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #404 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #404 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #404 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #404 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #404 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.091665 USDC on base for Northwind GPU, ~14s, quoted 2026-12-28T22:02:45.351Z |
| ✅ | Round · auction #404 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #403 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #403 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #403 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #403 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #403 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #403 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #403 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #403 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #403 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #403 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #403 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #403 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #403 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #403 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #403 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000024223274419299 ETH on base for Baobab Compute, ~14s, quoted 2026-12-28T19:02:33.300Z |
| ✅ | Round · auction #403 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #402 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #402 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #402 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #402 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #402 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #402 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #402 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #402 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #402 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #402 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #402 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #402 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #402 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #402 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #402 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.116937828062055 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-28T16:02:45.118Z |
| ✅ | Round · auction #402 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #401 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #401 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #401 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #401 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #401 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #401 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #401 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #401 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #401 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #401 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #401 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #401 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #401 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #401 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #401 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.046293 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-28T13:03:08.599Z |
| ✅ | Round · auction #401 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #400 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #400 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #400 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #400 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #400 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #400 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #400 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #400 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #400 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #400 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #400 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #400 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #400 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #400 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #400 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.053362 USDC on arb for Ember Compute, ~11s, quoted 2026-12-28T10:02:31.710Z |
| ✅ | Round · auction #400 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #399 | dashboard result = on-chain result | "8x H100 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #399 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #399 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #399 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #399 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #399 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #399 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #399 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #399 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #399 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #399 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #399 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #399 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #399 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #399 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.090656 USDC on base for Northwind GPU, ~14s, quoted 2026-12-28T07:02:32.265Z |
| ✅ | Round · auction #399 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #398 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #398 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #398 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #398 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #398 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #398 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #398 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #398 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #398 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #398 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #398 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #398 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #398 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #398 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #398 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.00002451199732535 ETH on base for Baobab Compute, ~14s, quoted 2026-12-28T04:03:08.075Z |
| ✅ | Round · auction #398 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #397 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #397 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #397 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #397 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #397 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #397 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #397 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #397 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #397 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #397 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #397 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #397 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #397 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #397 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #397 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.122336418663459 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-28T01:02:45.137Z |
| ✅ | Round · auction #397 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #396 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #396 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #396 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #396 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #396 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #396 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #396 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #396 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #396 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #396 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #396 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #396 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #396 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #396 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #396 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.047904 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-27T22:02:32.436Z |
| ✅ | Round · auction #396 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 5/5 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #395 | dashboard result = on-chain result | "4x A100 · 2 hours": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #395 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #395 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #395 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #395 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #395 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #395 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #395 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #395 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #395 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #395 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #395 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #395 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #395 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #395 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.057185 USDC on arb for Ember Compute, ~11s, quoted 2026-12-27T19:02:56.827Z |
| ✅ | Round · auction #395 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #388 | dashboard result = on-chain result | "8x H100 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #388 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #388 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #388 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #388 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #388 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #388 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #388 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #388 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #388 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #388 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #388 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #388 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #388 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #388 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.095966 USDC on base for Northwind GPU, ~14s, quoted 2026-12-26T22:02:56.848Z |
| ✅ | Round · auction #388 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #387 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #387 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #387 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #387 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #387 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #387 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #387 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #387 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #387 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #387 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #387 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #387 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #387 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #387 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #387 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000024696129747088 ETH on base for Baobab Compute, ~14s, quoted 2026-12-26T19:02:45.026Z |
| ✅ | Round · auction #387 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 5/5 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #386 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #386 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #386 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #386 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #386 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #386 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #386 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #386 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #386 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #386 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #386 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #386 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #386 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #386 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #386 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.122651103348774 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-26T16:02:32.015Z |
| ✅ | Round · auction #386 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #385 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #385 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #385 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #385 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #385 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #385 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #385 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #385 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #385 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #385 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #385 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #385 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #385 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #385 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #385 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.048254 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-26T13:02:56.580Z |
| ✅ | Round · auction #385 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #384 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #384 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #384 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #384 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #384 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #384 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #384 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #384 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #384 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #384 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #384 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #384 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #384 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #384 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #384 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.056879 USDC on arb for Ember Compute, ~11s, quoted 2026-12-26T10:03:09.972Z |
| ✅ | Round · auction #384 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #383 | dashboard result = on-chain result | "8x H100 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #383 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #383 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #383 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #383 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #383 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #383 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #383 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #383 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #383 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #383 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #383 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #383 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #383 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #383 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.096708 USDC on base for Northwind GPU, ~14s, quoted 2026-12-26T07:02:30.097Z |
| ✅ | Round · auction #383 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #382 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #382 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #382 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #382 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #382 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #382 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #382 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #382 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #382 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #382 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #382 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #382 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #382 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #382 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #382 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000025179746243577 ETH on base for Baobab Compute, ~14s, quoted 2026-12-26T04:02:33.409Z |
| ✅ | Round · auction #382 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #381 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #381 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #381 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #381 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #381 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #381 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #381 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #381 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #381 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #381 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #381 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #381 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #381 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #381 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #381 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.125318430681444 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-26T01:02:33.067Z |
| ✅ | Round · auction #381 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #380 | dashboard result = on-chain result | "8x L40S · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #380 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #380 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #380 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #380 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #380 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #380 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #380 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #380 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #380 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #380 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #380 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #380 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #380 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #380 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.048846 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-25T22:02:32.226Z |
| ✅ | Round · auction #380 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 5/5 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #379 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #379 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #379 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #379 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #379 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #379 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #379 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #379 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #379 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #379 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #379 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #379 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #379 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #379 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #379 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.056795 USDC on arb for Ember Compute, ~11s, quoted 2026-12-25T19:02:31.630Z |
| ✅ | Round · auction #379 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #378 | dashboard result = on-chain result | "8x H100 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #378 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #378 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #378 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #378 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #378 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #378 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #378 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #378 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #378 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #378 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #378 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #378 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #378 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #378 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.094559 USDC on base for Northwind GPU, ~14s, quoted 2026-12-25T16:02:32.365Z |
| ✅ | Round · auction #378 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #377 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #377 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #377 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #377 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #377 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #377 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #377 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #377 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #377 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #377 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #377 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #377 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #377 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #377 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #377 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000024776916965202 ETH on base for Baobab Compute, ~14s, quoted 2026-12-25T13:02:44.911Z |
| ✅ | Round · auction #377 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #376 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #376 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #376 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #376 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #376 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #376 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #376 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #376 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #376 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #376 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #376 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #376 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #376 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #376 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #376 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.126736010263863 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-25T10:02:32.386Z |
| ✅ | Round · auction #376 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #375 | dashboard result = on-chain result | "8x L40S · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #375 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #375 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #375 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #375 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #375 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #375 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #375 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #375 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #375 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #375 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #375 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #375 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #375 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #375 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.049634 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-25T08:47:08.526Z |
| ✅ | Round · auction #375 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 5/5 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #374 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #374 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #374 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #374 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #374 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #374 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #374 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #374 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #374 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #374 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #374 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #374 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #374 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #374 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #374 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.058274 USDC on arb for Ember Compute, ~11s, quoted 2026-12-25T05:47:08.653Z |
| ✅ | Round · auction #374 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #373 | dashboard result = on-chain result | "8x H100 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 440 (dashboard 440), 5 sealed entries |
| ✅ | Round · auction #373 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #373 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #373 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #373 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #373 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #373 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #373 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #373 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #373 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #373 | pool #1 submitted by quill: failed on Sepolia, as the dashboard says | Sepolia 0x7823b8eb…77371f status 0x0 — the entry did not count |
| ⚪ | Round · auction #373 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #373 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #373 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.096796 USDC on base for Northwind GPU, ~14s, quoted 2026-12-25T02:47:06.914Z |
| ✅ | Round · auction #373 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #367 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #367 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #367 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #367 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #367 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #367 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #367 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #367 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #367 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #367 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #367 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #367 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #367 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #367 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #367 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000025261772750539 ETH on base for Baobab Compute, ~14s, quoted 2026-12-24T08:47:09.051Z |
| ✅ | Round · auction #367 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #366 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #366 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #366 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #366 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #366 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #366 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #366 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #366 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #366 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #366 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #366 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #366 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #366 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #366 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #366 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.122540214459663 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-24T05:47:09.239Z |
| ✅ | Round · auction #366 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #365 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #365 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #365 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #365 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #365 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #365 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #365 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #365 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #365 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #365 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #365 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #365 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #365 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #365 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #365 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.047739 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-24T02:47:21.089Z |
| ✅ | Round · auction #365 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #364 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #364 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #364 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #364 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #364 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #364 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #364 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #364 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #364 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #364 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #364 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #364 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #364 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #364 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #364 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.056362 USDC on arb for Ember Compute, ~11s, quoted 2026-12-23T23:47:09.232Z |
| ✅ | Round · auction #364 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #363 | dashboard result = on-chain result | "8x H100 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #363 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #363 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #363 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #363 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #363 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #363 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #363 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #363 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #363 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #363 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #363 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #363 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #363 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #363 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.095496 USDC on base for Northwind GPU, ~14s, quoted 2026-12-23T20:47:09.228Z |
| ✅ | Round · auction #363 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #362 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #362 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #362 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #362 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #362 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #362 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #362 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #362 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #362 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #362 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #362 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #362 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #362 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #362 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #362 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000025305383623975 ETH on base for Baobab Compute, ~14s, quoted 2026-12-23T17:47:57.874Z |
| ✅ | Round · auction #362 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #361 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 5 sealed entries |
| ✅ | Round · auction #361 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #361 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #361 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #361 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #361 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #361 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #361 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #361 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #361 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #361 | pool #1 submitted by quill: failed on Sepolia, as the dashboard says | Sepolia 0x11d0c611…6c43de status 0x0 — the entry did not count |
| ⚪ | Round · auction #361 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #361 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #361 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.118144618855263 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-23T14:47:21.050Z |
| ✅ | Round · auction #361 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #360 | dashboard result = on-chain result | "8x L40S · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #360 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #360 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #360 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #360 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #360 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #360 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #360 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #360 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #360 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #360 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #360 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #360 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #360 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #360 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.047098 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-23T11:47:08.751Z |
| ✅ | Round · auction #360 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #359 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #359 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #359 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #359 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #359 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #359 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #359 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #359 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #359 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #359 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #359 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #359 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #359 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #359 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #359 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #358 | dashboard result = on-chain result | "8x H100 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #358 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #358 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #358 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #358 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #358 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #358 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #358 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #358 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #358 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #358 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #358 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #358 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #358 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #358 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.091621 USDC on base for Northwind GPU, ~14s, quoted 2026-12-23T05:47:33.099Z |
| ✅ | Round · auction #358 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #357 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #357 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #357 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #357 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #357 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #357 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #357 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #357 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #357 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #357 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #357 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #357 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #357 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #357 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #357 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000024902225734522 ETH on base for Baobab Compute, ~14s, quoted 2026-12-23T02:47:09.160Z |
| ✅ | Round · auction #357 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #356 | dashboard result = on-chain result | "8x H200 · 1 hour": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #356 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #356 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #356 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #356 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #356 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #356 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #356 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #356 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #356 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #356 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #356 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #356 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #356 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #356 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.124077673922202 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-22T23:47:09.058Z |
| ✅ | Round · auction #356 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #355 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #355 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #355 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #355 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #355 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #355 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #355 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #355 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #355 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #355 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #355 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #355 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #355 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #355 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #355 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.047258 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-22T20:47:09.168Z |
| ✅ | Round · auction #355 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #354 | dashboard result = on-chain result | "4x A100 · 2 hours": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #354 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #354 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #354 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #354 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #354 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #354 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #354 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #354 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #354 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #354 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #354 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #354 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #354 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #354 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.051782 USDC on arb for Ember Compute, ~11s, quoted 2026-12-22T17:47:09.625Z |
| ✅ | Round · auction #354 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 5/5 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #353 | dashboard result = on-chain result | "8x H100 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #353 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #353 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #353 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #353 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #353 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #353 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #353 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #353 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #353 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #353 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #353 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #353 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #353 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #353 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.089121 USDC on base for Northwind GPU, ~14s, quoted 2026-12-22T14:47:33.901Z |
| ✅ | Round · auction #353 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #352 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #352 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #352 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #352 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #352 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #352 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #352 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #352 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #352 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #352 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #352 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #352 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #352 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #352 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #352 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000025410675489697 ETH on base for Baobab Compute, ~14s, quoted 2026-12-22T11:47:09.002Z |
| ✅ | Round · auction #352 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #351 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #351 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #351 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #351 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #351 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #351 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #351 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #351 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #351 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #351 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #351 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #351 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #351 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #351 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #351 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.115859908139976 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-22T08:46:56.883Z |
| ✅ | Round · auction #351 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #350 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #350 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #350 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #350 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #350 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #350 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #350 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #350 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #350 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #350 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #350 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #350 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #350 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #350 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #350 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.045682 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-22T05:47:45.093Z |
| ✅ | Round · auction #350 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #349 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #349 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #349 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #349 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #349 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #349 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #349 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #349 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #349 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #349 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #349 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #349 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #349 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #349 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #349 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.055231 USDC on arb for Ember Compute, ~11s, quoted 2026-12-22T02:46:56.884Z |
| ✅ | Round · auction #349 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #348 | dashboard result = on-chain result | "8x H100 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #348 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #348 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #348 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #348 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #348 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #348 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #348 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #348 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #348 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #348 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #348 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #348 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #348 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #348 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.092848 USDC on base for Northwind GPU, ~14s, quoted 2026-12-21T23:47:08.896Z |
| ✅ | Round · auction #348 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #347 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 180 (dashboard 180), 5 sealed entries |
| ✅ | Round · auction #347 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D); winner + price public: true |
| ⚪ | Round · auction #347 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #347 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #347 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #347 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #347 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #347 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #347 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #347 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #347 | pool #1 submitted by quill: failed on Sepolia, as the dashboard says | Sepolia 0x6664ca87…3ca197 status 0x0 — the entry did not count |
| ⚪ | Round · auction #347 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #347 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #347 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000025899033211175 ETH on base for Baobab Compute, ~14s, quoted 2026-12-21T20:47:20.866Z |
| ✅ | Round · auction #347 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #346 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #346 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #346 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #346 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #346 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #346 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #346 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #346 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #346 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #346 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #346 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #346 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #346 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #346 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #346 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.122052702947175 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-21T17:46:57.100Z |
| ✅ | Round · auction #346 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #345 | dashboard result = on-chain result | "8x L40S · 1 hour": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #345 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #345 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #345 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #345 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #345 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #345 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #345 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #345 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #345 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #345 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #345 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #345 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #345 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #345 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.04843 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-21T14:46:56.387Z |
| ✅ | Round · auction #345 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #344 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #344 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #344 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #344 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #344 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #344 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #344 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #344 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #344 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #344 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #344 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #344 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #344 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #344 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #344 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.057661 USDC on arb for Ember Compute, ~11s, quoted 2026-12-21T11:46:57.045Z |
| ✅ | Round · auction #344 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #343 | dashboard result = on-chain result | "8x H100 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #343 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #343 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #343 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #343 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #343 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #343 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #343 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #343 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #343 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #343 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #343 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #343 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #343 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #343 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.097852 USDC on base for Northwind GPU, ~14s, quoted 2026-12-21T08:46:56.778Z |
| ✅ | Round · auction #343 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #342 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #342 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #342 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #342 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #342 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #342 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #342 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #342 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #342 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #342 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #342 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #342 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #342 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #342 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #342 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000026917036524793 ETH on base for Baobab Compute, ~14s, quoted 2026-12-21T05:47:09.019Z |
| ✅ | Round · auction #342 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #341 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #341 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #341 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #341 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #341 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #341 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #341 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #341 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #341 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #341 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #341 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #341 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #341 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #341 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #341 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.127726018273854 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-21T02:46:56.740Z |
| ✅ | Round · auction #341 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #340 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #340 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #340 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #340 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #340 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #340 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #340 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #340 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #340 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #340 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #340 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #340 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #340 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #340 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #340 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.050105 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-20T23:47:32.443Z |
| ✅ | Round · auction #340 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #339 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #339 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #339 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #339 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #339 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #339 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #339 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #339 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #339 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #339 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #339 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #339 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #339 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #339 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #339 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.060394 USDC on arb for Ember Compute, ~11s, quoted 2026-12-20T20:46:56.916Z |
| ✅ | Round · auction #339 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #338 | dashboard result = on-chain result | "8x H100 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #338 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #338 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #338 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #338 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #338 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #338 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #338 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #338 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #338 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #338 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #338 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #338 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #338 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #338 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.099866 USDC on base for Northwind GPU, ~14s, quoted 2026-12-20T17:46:58.835Z |
| ✅ | Round · auction #338 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #337 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #337 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #337 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #337 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #337 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #337 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #337 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #337 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #337 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #337 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #337 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #337 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #337 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #337 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #337 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000026852264877671 ETH on base for Baobab Compute, ~14s, quoted 2026-12-20T14:47:08.975Z |
| ✅ | Round · auction #337 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #336 | dashboard result = on-chain result | "8x H200 · 1 hour": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #336 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #336 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #336 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #336 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #336 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #336 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #336 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #336 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #336 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #336 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #336 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #336 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #336 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #336 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.13125847874139 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-20T11:46:56.999Z |
| ✅ | Round · auction #336 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #335 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #335 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #335 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #335 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #335 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #335 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #335 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #335 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #335 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #335 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #335 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #335 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #335 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #335 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #335 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.051927 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-20T08:46:55.992Z |
| ✅ | Round · auction #335 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #334 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #334 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #334 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #334 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #334 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #334 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #334 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #334 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #334 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #334 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #334 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #334 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #334 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #334 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #334 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.060927 USDC on arb for Ember Compute, ~11s, quoted 2026-12-20T05:47:09.070Z |
| ✅ | Round · auction #334 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #333 | dashboard result = on-chain result | "8x H100 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #333 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #333 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #333 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #333 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #333 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #333 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #333 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #333 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #333 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #333 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #333 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #333 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #333 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #333 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.101888 USDC on base for Northwind GPU, ~14s, quoted 2026-12-20T02:46:56.137Z |
| ✅ | Round · auction #333 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #332 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #332 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #332 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #332 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #332 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #332 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #332 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #332 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #332 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #332 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #332 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #332 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #332 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #332 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #332 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000027273163697995 ETH on base for Baobab Compute, ~14s, quoted 2026-12-19T23:47:20.864Z |
| ✅ | Round · auction #332 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #331 | dashboard result = on-chain result | "8x H200 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #331 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #331 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #331 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #331 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #331 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #331 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #331 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #331 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #331 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #331 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #331 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #331 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #331 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #331 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.13260712739274 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-19T20:47:09.028Z |
| ✅ | Round · auction #331 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 5/5 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #330 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #330 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #330 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #330 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #330 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #330 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #330 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #330 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #330 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #330 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #330 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #330 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #330 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #330 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #330 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.050921 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-19T17:46:56.708Z |
| ✅ | Round · auction #330 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #329 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #329 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #329 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #329 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #329 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #329 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #329 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #329 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #329 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #329 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #329 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #329 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #329 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #329 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #329 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.061123 USDC on arb for Ember Compute, ~11s, quoted 2026-12-19T14:46:56.555Z |
| ✅ | Round · auction #329 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #328 | dashboard result = on-chain result | "8x H100 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #328 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #328 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #328 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #328 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #328 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #328 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #328 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #328 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #328 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #328 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #328 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #328 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #328 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #328 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.103856 USDC on base for Northwind GPU, ~14s, quoted 2026-12-19T11:46:56.078Z |
| ✅ | Round · auction #328 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #327 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #327 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #327 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #327 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #327 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #327 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #327 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #327 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #327 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #327 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #327 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #327 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #327 | hijack attempt refused by the vault on NEAR | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #327 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ✅ | Round · auction #327 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000027239339242265 ETH on base for Baobab Compute, ~14s, quoted 2026-12-19T08:46:56.637Z |
| ✅ | Round · auction #327 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #326 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #326 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #326 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #326 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #326 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #326 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #326 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #326 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #326 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #326 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
| ⚪ | Round · auction #326 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR archival RPC: time budget of 100 min used up |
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
