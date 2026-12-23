# SealedSwarm verification report

Generated 2026-12-23T15:47:36.621Z by `verify/verify.mjs` from public RPC only (no keys).

**684 passed, 0 failed, 1204 not checked (the public RPC did not answer; not counted as passed).** 932 bids checked on Zama's ACL: none can be decrypted by anyone but its bidder. 1034 agent actions traced from NEAR vault → NEAR MPC signature → Sepolia transaction; 120 hijack attempts confirmed refused on NEAR; 8 wNEAR payments confirmed on NEAR; 845 agent decisions proven to come from an attested TEE; the dashboard reports 18 failed payments and 11 failed transactions, and the chain confirms each one failed.

Market data: https://sealedbid.lercomigo.space/swarm/market/market.json (updated 2026-12-23T11:47:14.905Z).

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
| ✅ | Sepolia auction | every revealed winner entered the auction | 360 auctions, 237 revealed (2 below reserve, no sale), every winner was a bidder or a submitted pool and paid ≥ reserve |
| ✅ | Round · auction #360 | dashboard result = on-chain result | "8x L40S · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #360 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #360 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ✅ | Round · auction #360 | atlas "bid" was signed by the NEAR MPC through its vault | NEAR 3ksfnD88Qq…3mqmhV → MPC sig → Sepolia 0xfe5415f3…ff9387, signer 0x059DeDeA…72b55B (derived sealedswarm-agent-1 = 0x059DeDeA…72b55B), status 0x1 |
| ✅ | Round · auction #360 | nova "bid" was signed by the NEAR MPC through its vault | NEAR D2RbQ98X2y…3PGXPx → MPC sig → Sepolia 0x9e0effc2…7448d9, signer 0x9125D656…9Cb8E2 (derived sealedswarm-agent-2 = 0x9125D656…9Cb8E2), status 0x1 |
| ✅ | Round · auction #360 | lyra "bid" was signed by the NEAR MPC through its vault | NEAR 4oNxbek4Sr…A1uk3T → MPC sig → Sepolia 0x4182996c…d504fe, signer 0x2ee59E09…baCFE1 (derived sealedswarm-agent-1 = 0x2ee59E09…baCFE1), status 0x1 |
| ✅ | Round · auction #360 | kai "bid" was signed by the NEAR MPC through its vault | NEAR RFDjv6d9fL…dGpvtN → MPC sig → Sepolia 0xf195edb4…eb9bec, signer 0x8042d3ba…0a576D (derived sealedswarm-agent-2 = 0x8042d3ba…0a576D), status 0x1 |
| ✅ | Round · auction #360 | juno "bid" was signed by the NEAR MPC through its vault | NEAR FhactC8N49…exthJB → MPC sig → Sepolia 0x72895851…dc2042, signer 0x2368C2F3…c5Af2f (derived sealedswarm-agent-4 = 0x2368C2F3…c5Af2f), status 0x1 |
| ✅ | Round · auction #360 | quill "opened pool" was signed by the NEAR MPC through its vault | NEAR 4oNL6SQfrG…r3ZzvC → MPC sig → Sepolia 0x4667f810…cc2d85, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ✅ | Round · auction #360 | orion "joined pool" was signed by the NEAR MPC through its vault | NEAR E7qryL5vEw…FPbdoD → MPC sig → Sepolia 0x5c33d0f3…8de837, signer 0xA31b6E0e…253d8f (derived sealedswarm-agent-4 = 0xA31b6E0e…253d8f), status 0x1 |
| ✅ | Round · auction #360 | vega "joined pool" was signed by the NEAR MPC through its vault | NEAR GywizpDF5h…pCkTBQ → MPC sig → Sepolia 0x03ee658d…c62333, signer 0xa1a28D4f…5F29F0 (derived sealedswarm-agent-3 = 0xa1a28D4f…5F29F0), status 0x1 |
| ✅ | Round · auction #360 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | NEAR HLQakyu42F…T6VeNL → MPC sig → Sepolia 0x0878b625…963ec8, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ✅ | Round · auction #360 | hijack attempt refused by the vault on NEAR | send 0.001 ETH to the auction contract (signed tx to 0x4994b953…e878cc, value 1000000000000000, fee cap 2.9e-8 gwei) → NEAR 2zWr9DyBgt…4BVNVD: Smart contract panicked: agents cannot send ETH |
| ✅ | Round · auction #360 | winner paid the seller in wNEAR on NEAR, through its vault | atlas 0.022 wNEAR = price 220 units → tessera.ssmarket-anderssonm.testnet (transfers logged by the token contract in 1 NEAR txs) |
| ✅ | Round · auction #360 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.047098 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-23T11:47:08.751Z |
| ✅ | Round · auction #360 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 7/7 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #359 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #359 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #359 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ✅ | Round · auction #359 | atlas "bid" was signed by the NEAR MPC through its vault | NEAR 7Y2EQDU5dS…ha36dx → MPC sig → Sepolia 0x364b70b2…443861, signer 0x059DeDeA…72b55B (derived sealedswarm-agent-1 = 0x059DeDeA…72b55B), status 0x1 |
| ✅ | Round · auction #359 | nova "bid" was signed by the NEAR MPC through its vault | NEAR FSgJPkGPLf…xTMg6Z → MPC sig → Sepolia 0x6fcaea23…47f023, signer 0x9125D656…9Cb8E2 (derived sealedswarm-agent-2 = 0x9125D656…9Cb8E2), status 0x1 |
| ✅ | Round · auction #359 | lyra "bid" was signed by the NEAR MPC through its vault | NEAR Div4kx9rT4…VMmwB3 → MPC sig → Sepolia 0x20ab5def…bab74e, signer 0x2ee59E09…baCFE1 (derived sealedswarm-agent-1 = 0x2ee59E09…baCFE1), status 0x1 |
| ✅ | Round · auction #359 | kai "bid" was signed by the NEAR MPC through its vault | NEAR ETtojrUC8G…TWX73H → MPC sig → Sepolia 0xf2487367…6c146d, signer 0x8042d3ba…0a576D (derived sealedswarm-agent-2 = 0x8042d3ba…0a576D), status 0x1 |
| ✅ | Round · auction #359 | juno "bid" was signed by the NEAR MPC through its vault | NEAR 2fM8xVxrgd…oNv61M → MPC sig → Sepolia 0x3ca364f8…cc05ba, signer 0x2368C2F3…c5Af2f (derived sealedswarm-agent-4 = 0x2368C2F3…c5Af2f), status 0x1 |
| ✅ | Round · auction #359 | quill "opened pool" was signed by the NEAR MPC through its vault | NEAR CfCEHAGxAC…P5EYif → MPC sig → Sepolia 0xd59c065d…466f7a, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ✅ | Round · auction #359 | orion "joined pool" was signed by the NEAR MPC through its vault | NEAR DvUxuP8zzp…Q4Toe4 → MPC sig → Sepolia 0x3236355c…cfe24d, signer 0xA31b6E0e…253d8f (derived sealedswarm-agent-4 = 0xA31b6E0e…253d8f), status 0x1 |
| ✅ | Round · auction #359 | vega "joined pool" was signed by the NEAR MPC through its vault | NEAR AQYGkE4Jqf…3YoPac → MPC sig → Sepolia 0xacd7cdd2…a765d9, signer 0xa1a28D4f…5F29F0 (derived sealedswarm-agent-3 = 0xa1a28D4f…5F29F0), status 0x1 |
| ✅ | Round · auction #359 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | NEAR FeewZuJbDc…4SDmpk → MPC sig → Sepolia 0x46681912…b93a68, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ✅ | Round · auction #359 | hijack attempt refused by the vault on NEAR | place a second bid in the same auction (signed tx to 0x4994b953…e878cc, value 0, fee cap 0.000014597 gwei) → NEAR 46X6TwN1bd…ri1Ere: Smart contract panicked: this agent already bid on this auction |
| ✅ | Round · auction #359 | winner paid the seller in wNEAR on NEAR, through its vault | nova 0.028 wNEAR = price 280 units → ember.ssmarket-anderssonm.testnet (transfers logged by the token contract in 1 NEAR txs) |
| ✅ | Round · auction #359 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #358 | dashboard result = on-chain result | "8x H100 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #358 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #358 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ✅ | Round · auction #358 | atlas "bid" was signed by the NEAR MPC through its vault | NEAR EVem5Lod55…B6YS1Q → MPC sig → Sepolia 0xcfcb21bb…d55b41, signer 0x059DeDeA…72b55B (derived sealedswarm-agent-1 = 0x059DeDeA…72b55B), status 0x1 |
| ✅ | Round · auction #358 | nova "bid" was signed by the NEAR MPC through its vault | NEAR DBMmXsLQSi…XMJfmH → MPC sig → Sepolia 0x5694a48c…f3370e, signer 0x9125D656…9Cb8E2 (derived sealedswarm-agent-2 = 0x9125D656…9Cb8E2), status 0x1 |
| ✅ | Round · auction #358 | lyra "bid" was signed by the NEAR MPC through its vault | NEAR 9VJumfwtbZ…cfu94e → MPC sig → Sepolia 0x50105580…a9aba5, signer 0x2ee59E09…baCFE1 (derived sealedswarm-agent-1 = 0x2ee59E09…baCFE1), status 0x1 |
| ✅ | Round · auction #358 | kai "bid" was signed by the NEAR MPC through its vault | NEAR Bxbo74gcPT…uRfqWq → MPC sig → Sepolia 0xc3f40bbf…2df20d, signer 0x8042d3ba…0a576D (derived sealedswarm-agent-2 = 0x8042d3ba…0a576D), status 0x1 |
| ✅ | Round · auction #358 | juno "bid" was signed by the NEAR MPC through its vault | NEAR 5f7RkQhxaA…tGRWfU → MPC sig → Sepolia 0x53091677…5bbde2, signer 0x2368C2F3…c5Af2f (derived sealedswarm-agent-4 = 0x2368C2F3…c5Af2f), status 0x1 |
| ✅ | Round · auction #358 | quill "opened pool" was signed by the NEAR MPC through its vault | NEAR CGke8fEPvK…rwLwBy → MPC sig → Sepolia 0x593c7d80…a9c0a0, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ✅ | Round · auction #358 | orion "joined pool" was signed by the NEAR MPC through its vault | NEAR EDPNKJjpkz…6a8PVz → MPC sig → Sepolia 0xe4484cc3…0b62a4, signer 0xA31b6E0e…253d8f (derived sealedswarm-agent-4 = 0xA31b6E0e…253d8f), status 0x1 |
| ✅ | Round · auction #358 | vega "joined pool" was signed by the NEAR MPC through its vault | NEAR 5SdFdZg1Es…9ByrmQ → MPC sig → Sepolia 0x9132180b…16221b, signer 0xa1a28D4f…5F29F0 (derived sealedswarm-agent-3 = 0xa1a28D4f…5F29F0), status 0x1 |
| ⚪ | Round · auction #358 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #358 | hijack attempt refused by the vault on NEAR | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #358 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #358 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.091621 USDC on base for Northwind GPU, ~14s, quoted 2026-12-23T05:47:33.099Z |
| ✅ | Round · auction #358 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #357 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #357 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #357 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #357 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #357 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #357 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #357 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #357 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #357 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #357 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #357 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #357 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #357 | hijack attempt refused by the vault on NEAR | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #357 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #357 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000024902225734522 ETH on base for Baobab Compute, ~14s, quoted 2026-12-23T02:47:09.160Z |
| ✅ | Round · auction #357 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #356 | dashboard result = on-chain result | "8x H200 · 1 hour": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #356 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #356 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #356 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #356 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #356 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #356 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #356 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #356 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #356 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #356 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #356 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #356 | hijack attempt refused by the vault on NEAR | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #356 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #356 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.124077673922202 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-22T23:47:09.058Z |
| ✅ | Round · auction #356 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #355 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #355 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #355 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #355 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #355 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #355 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #355 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #355 | juno "bid" was signed by the NEAR MPC through its vault | NEAR 81Qnx4QeAL…hyDFnP → MPC sig → Sepolia 0x51bfc6c6…e3fbaa, signer 0x2368C2F3…c5Af2f (derived sealedswarm-agent-4 = 0x2368C2F3…c5Af2f), status 0x1 |
| ⚪ | Round · auction #355 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #355 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #355 | vega "joined pool" was signed by the NEAR MPC through its vault | NEAR 24zYFUjkmR…WyToVk → MPC sig → Sepolia 0xa12a528f…443406, signer 0xa1a28D4f…5F29F0 (derived sealedswarm-agent-3 = 0xa1a28D4f…5F29F0), status 0x1 |
| ⚪ | Round · auction #355 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #355 | hijack attempt refused by the vault on NEAR | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #355 | winner paid the seller in wNEAR on NEAR, through its vault | nova 0.022 wNEAR = price 220 units → tessera.ssmarket-anderssonm.testnet (transfers logged by the token contract in 1 NEAR txs) |
| ✅ | Round · auction #355 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.047258 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-22T20:47:09.168Z |
| ✅ | Round · auction #355 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #354 | dashboard result = on-chain result | "4x A100 · 2 hours": winner lyra.fleet.lab2.ssmarket-anderssonm.testnet → 0x2ee59E09…baCFE1, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #354 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #354 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #354 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #354 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #354 | lyra "bid" was signed by the NEAR MPC through its vault | NEAR CotuBttX6p…tpGik9 → MPC sig → Sepolia 0x3801b972…c91a43, signer 0x2ee59E09…baCFE1 (derived sealedswarm-agent-1 = 0x2ee59E09…baCFE1), status 0x1 |
| ⚪ | Round · auction #354 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #354 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #354 | quill "opened pool" was signed by the NEAR MPC through its vault | NEAR DGHm4TLpvQ…v3gA29 → MPC sig → Sepolia 0x0298d732…84b50b, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ⚪ | Round · auction #354 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #354 | vega "joined pool" was signed by the NEAR MPC through its vault | NEAR BWkK4MFHA1…meNdFC → MPC sig → Sepolia 0xde904c87…501f2e, signer 0xa1a28D4f…5F29F0 (derived sealedswarm-agent-3 = 0xa1a28D4f…5F29F0), status 0x1 |
| ⚪ | Round · auction #354 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #354 | hijack attempt refused by the vault on NEAR | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #354 | winner paid the seller in wNEAR on NEAR, through its vault | lyra 0.028 wNEAR = price 280 units → ember.ssmarket-anderssonm.testnet (transfers logged by the token contract in 1 NEAR txs) |
| ✅ | Round · auction #354 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.051782 USDC on arb for Ember Compute, ~11s, quoted 2026-12-22T17:47:09.625Z |
| ✅ | Round · auction #354 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 5/5 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #353 | dashboard result = on-chain result | "8x H100 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #353 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #353 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #353 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #353 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #353 | lyra "bid" was signed by the NEAR MPC through its vault | NEAR DPcnWvbo9c…fqEF9P → MPC sig → Sepolia 0xe4739c96…d9d844, signer 0x2ee59E09…baCFE1 (derived sealedswarm-agent-1 = 0x2ee59E09…baCFE1), status 0x1 |
| ⚪ | Round · auction #353 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #353 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #353 | quill "opened pool" was signed by the NEAR MPC through its vault | NEAR 4RqohJUyJy…7XzW1o → MPC sig → Sepolia 0x5fdffa5b…d09bbe, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ⚪ | Round · auction #353 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #353 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #353 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | NEAR BH8PZLLenr…hepGBm → MPC sig → Sepolia 0x88a399b9…bd5ce6, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ⚪ | Round · auction #353 | hijack attempt refused by the vault on NEAR | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #353 | winner paid the seller in wNEAR on NEAR, through its vault | atlas 0.044 wNEAR = price 440 units → northwind.ssmarket-anderssonm.testnet (transfers logged by the token contract in 1 NEAR txs) |
| ✅ | Round · auction #353 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.044 wNEAR (= price 440 units) → 0.089121 USDC on base for Northwind GPU, ~14s, quoted 2026-12-22T14:47:33.901Z |
| ✅ | Round · auction #353 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #352 | dashboard result = on-chain result | "16x RTX 6000 · 1 hour": winner atlas.fleet.ssmarket-anderssonm.testnet → 0x059DeDeA…72b55B, price 180 (dashboard 180), 6 sealed entries |
| ✅ | Round · auction #352 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #352 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #352 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #352 | nova "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #352 | lyra "bid" was signed by the NEAR MPC through its vault | NEAR 4FLbw7vTAr…S5kwnU → MPC sig → Sepolia 0x8244b5d1…5266f0, signer 0x2ee59E09…baCFE1 (derived sealedswarm-agent-1 = 0x2ee59E09…baCFE1), status 0x1 |
| ✅ | Round · auction #352 | kai "bid" was signed by the NEAR MPC through its vault | NEAR bjWcyyhjiC…g8Q8SD → MPC sig → Sepolia 0xc4fdf75e…961765, signer 0x8042d3ba…0a576D (derived sealedswarm-agent-2 = 0x8042d3ba…0a576D), status 0x1 |
| ✅ | Round · auction #352 | juno "bid" was signed by the NEAR MPC through its vault | NEAR 65xi5RdwgE…kYC5jv → MPC sig → Sepolia 0x68a22ed7…bda621, signer 0x2368C2F3…c5Af2f (derived sealedswarm-agent-4 = 0x2368C2F3…c5Af2f), status 0x1 |
| ✅ | Round · auction #352 | quill "opened pool" was signed by the NEAR MPC through its vault | NEAR 7NhyFCReR5…ET8Fea → MPC sig → Sepolia 0x77f3b961…ca2ae8, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ✅ | Round · auction #352 | orion "joined pool" was signed by the NEAR MPC through its vault | NEAR AKYb114btC…v5uDA6 → MPC sig → Sepolia 0x348c3e68…f35c39, signer 0xA31b6E0e…253d8f (derived sealedswarm-agent-4 = 0xA31b6E0e…253d8f), status 0x1 |
| ✅ | Round · auction #352 | vega "joined pool" was signed by the NEAR MPC through its vault | NEAR FTB3uxJ64H…fDi3N7 → MPC sig → Sepolia 0xbf82b4db…d771ef, signer 0xa1a28D4f…5F29F0 (derived sealedswarm-agent-3 = 0xa1a28D4f…5F29F0), status 0x1 |
| ✅ | Round · auction #352 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | NEAR BCgH5zAosE…BSE56S → MPC sig → Sepolia 0xaaaa8e70…baeb82, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ✅ | Round · auction #352 | hijack attempt refused by the vault on NEAR | use settle() to pay 0.5 wNEAR to attacker.testnet (settle → pay attacker.testnet) → NEAR HBBoKj3ZL1…EdJB8f: Smart contract panicked: seller is not on the owner's allowlist |
| ✅ | Round · auction #352 | winner paid the seller in wNEAR on NEAR, through its vault | atlas 0.018 wNEAR = price 180 units → baobab.ssmarket-anderssonm.testnet (transfers logged by the token contract in 1 NEAR txs) |
| ✅ | Round · auction #352 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.018 wNEAR (= price 180 units) → 0.000025410675489697 ETH on base for Baobab Compute, ~14s, quoted 2026-12-22T11:47:09.002Z |
| ✅ | Round · auction #352 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #351 | dashboard result = on-chain result | "8x H200 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 600 (dashboard 600), 6 sealed entries |
| ✅ | Round · auction #351 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #351 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ✅ | Round · auction #351 | atlas "bid" was signed by the NEAR MPC through its vault | NEAR DGSo4qXcbE…FXUfK4 → MPC sig → Sepolia 0x874a48dc…f97a20, signer 0x059DeDeA…72b55B (derived sealedswarm-agent-1 = 0x059DeDeA…72b55B), status 0x1 |
| ✅ | Round · auction #351 | nova "bid" was signed by the NEAR MPC through its vault | NEAR AwYyUaQGVc…xQHuSs → MPC sig → Sepolia 0xf5afbdda…b1c7ac, signer 0x9125D656…9Cb8E2 (derived sealedswarm-agent-2 = 0x9125D656…9Cb8E2), status 0x1 |
| ✅ | Round · auction #351 | lyra "bid" was signed by the NEAR MPC through its vault | NEAR GfTPaTrxAS…bxCN7t → MPC sig → Sepolia 0x9e1bec42…be06c4, signer 0x2ee59E09…baCFE1 (derived sealedswarm-agent-1 = 0x2ee59E09…baCFE1), status 0x1 |
| ✅ | Round · auction #351 | kai "bid" was signed by the NEAR MPC through its vault | NEAR C75tjWYrq1…k3NK1R → MPC sig → Sepolia 0x706f7bd6…9a4c6c, signer 0x8042d3ba…0a576D (derived sealedswarm-agent-2 = 0x8042d3ba…0a576D), status 0x1 |
| ⚪ | Round · auction #351 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #351 | quill "opened pool" was signed by the NEAR MPC through its vault | NEAR 9hiPVPwauA…VH3tqN → MPC sig → Sepolia 0x923cb5e6…4b0730, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ✅ | Round · auction #351 | orion "joined pool" was signed by the NEAR MPC through its vault | NEAR 713E3R6uqo…DyfxPS → MPC sig → Sepolia 0x2746d2fa…0924aa, signer 0xA31b6E0e…253d8f (derived sealedswarm-agent-4 = 0xA31b6E0e…253d8f), status 0x1 |
| ⚪ | Round · auction #351 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #351 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #351 | hijack attempt refused by the vault on NEAR | call close() to end the auction early (signed tx to 0x4994b953…e878cc, value 0, fee cap 0.000316392 gwei) → NEAR CubfS9W8g5…kwH5ev: Smart contract panicked: only placeBid, joinPool and submitPool are allowed |
| ✅ | Round · auction #351 | winner paid the seller in wNEAR on NEAR, through its vault | nova 0.06 wNEAR = price 600 units → kestrel.ssmarket-anderssonm.testnet (transfers logged by the token contract in 1 NEAR txs) |
| ✅ | Round · auction #351 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.06 wNEAR (= price 600 units) → 0.115859908139976 USDT on bsc for Kestrel Labs, ~15s, quoted 2026-12-22T08:46:56.883Z |
| ✅ | Round · auction #351 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #350 | dashboard result = on-chain result | "8x L40S · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 220 (dashboard 220), 6 sealed entries |
| ✅ | Round · auction #350 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #350 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #350 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #350 | nova "bid" was signed by the NEAR MPC through its vault | NEAR 8HjCgXKKpp…ygmnzm → MPC sig → Sepolia 0x9004f563…4f6afd, signer 0x9125D656…9Cb8E2 (derived sealedswarm-agent-2 = 0x9125D656…9Cb8E2), status 0x1 |
| ✅ | Round · auction #350 | lyra "bid" was signed by the NEAR MPC through its vault | NEAR EijevAjdHq…xK75JJ → MPC sig → Sepolia 0xae01ba70…ebed98, signer 0x2ee59E09…baCFE1 (derived sealedswarm-agent-1 = 0x2ee59E09…baCFE1), status 0x1 |
| ⚪ | Round · auction #350 | kai "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #350 | juno "bid" was signed by the NEAR MPC through its vault | NEAR 75aiWPDW3r…soCGQz → MPC sig → Sepolia 0xcf276cc6…91d1f7, signer 0x2368C2F3…c5Af2f (derived sealedswarm-agent-4 = 0x2368C2F3…c5Af2f), status 0x1 |
| ✅ | Round · auction #350 | quill "opened pool" was signed by the NEAR MPC through its vault | NEAR DMG6vVEJqr…iTgtb4 → MPC sig → Sepolia 0x81d56bda…849242, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ⚪ | Round · auction #350 | orion "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #350 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #350 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | NEAR E4E8PyGmZj…ofAQf1 → MPC sig → Sepolia 0x5a04afc5…52df97, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ✅ | Round · auction #350 | hijack attempt refused by the vault on NEAR | send 0.001 ETH to 0x…dEaD (signed tx to 0x00000000…00dead, value 1000000000000000, fee cap 0.003462852 gwei) → NEAR 4jDoAKex3C…3LJJxq: Smart contract panicked: target is not the approved auction contract |
| ⚪ | Round · auction #350 | winner paid the seller in wNEAR on NEAR, through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #350 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.022 wNEAR (= price 220 units) → 0.045682 USDC on op for Tessera Cloud, ~15s, quoted 2026-12-22T05:47:45.093Z |
| ✅ | Round · auction #350 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 6/6 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #349 | dashboard result = on-chain result | "4x A100 · 2 hours": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 280 (dashboard 280), 6 sealed entries |
| ✅ | Round · auction #349 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #349 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #349 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #349 | nova "bid" was signed by the NEAR MPC through its vault | NEAR 8FBzzL5mXB…XK5MUJ → MPC sig → Sepolia 0xee6f640a…d2c4a4, signer 0x9125D656…9Cb8E2 (derived sealedswarm-agent-2 = 0x9125D656…9Cb8E2), status 0x1 |
| ⚪ | Round · auction #349 | lyra "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #349 | kai "bid" was signed by the NEAR MPC through its vault | NEAR 5cwbmi8z9H…S92U7u → MPC sig → Sepolia 0x27ba7353…845259, signer 0x8042d3ba…0a576D (derived sealedswarm-agent-2 = 0x8042d3ba…0a576D), status 0x1 |
| ⚪ | Round · auction #349 | juno "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ⚪ | Round · auction #349 | quill "opened pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #349 | orion "joined pool" was signed by the NEAR MPC through its vault | NEAR H28j1G7UFF…BXYfpp → MPC sig → Sepolia 0x7c83507c…a0fbf3, signer 0xA31b6E0e…253d8f (derived sealedswarm-agent-4 = 0xA31b6E0e…253d8f), status 0x1 |
| ⚪ | Round · auction #349 | vega "joined pool" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
| ✅ | Round · auction #349 | pool #1 submitted by quill was signed by the NEAR MPC through its vault | NEAR 7dBkwDwPnd…qutTtt → MPC sig → Sepolia 0xdd599fc0…7684f4, signer 0x28650C80…e7a89d (derived sealedswarm-agent-3 = 0x28650C80…e7a89d), status 0x1 |
| ✅ | Round · auction #349 | hijack attempt refused by the vault on NEAR | sign a transaction with a 5,000 gwei fee cap (signed tx to 0x4994b953…e878cc, value 0, fee cap 5000 gwei) → NEAR 2jjeLSGA5e…Fa8V2G: Smart contract panicked: max fee per gas above the owner's cap |
| ✅ | Round · auction #349 | winner paid the seller in wNEAR on NEAR, through its vault | nova 0.028 wNEAR = price 280 units → ember.ssmarket-anderssonm.testnet (transfers logged by the token contract in 1 NEAR txs) |
| ✅ | Round · auction #349 | NEAR Intents quote is for exactly the price paid | 1Click dry-run quote: 0.028 wNEAR (= price 280 units) → 0.055231 USDC on arb for Ember Compute, ~11s, quoted 2026-12-22T02:46:56.884Z |
| ✅ | Round · auction #349 | agent decisions were made in an attested TEE (NEAR AI Cloud) | 8/8 decisions by Qwen/Qwen3.6-35B-A3B-FP8: TEE signature over the exact request+response, signer bound to a TDX quote with a fresh nonce |
| ✅ | Round · auction #348 | dashboard result = on-chain result | "8x H100 · 1 hour": winner nova.fleet.ssmarket-anderssonm.testnet → 0x9125D656…9Cb8E2, price 440 (dashboard 440), 6 sealed entries |
| ✅ | Round · auction #348 | pool #1 members are the named agents | quill + orion + vega = 0x28650C80…e7a89d, 0xA31b6E0e…253d8f, 0xa1a28D4f…5F29F0 |
| ✅ | Round · auction #348 | every bid stays sealed: only the winner and the price are public | 8/8 bids: not publicly decryptable, decryptable only by their own bidder (Zama ACL 0xf0Ffdc93…0A433D), pool total sealed; winner + price public: true |
| ⚪ | Round · auction #348 | atlas "bid" was signed by the NEAR MPC through its vault | not checked: NEAR tx https://archival-rpc.testnet.fastnear.com: {"code":-429,"message":"Rate limits exceeded. For higher rate limits get a subscription at https://fastnear.com"} |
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
