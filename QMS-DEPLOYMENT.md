# Gauntlet on QMS Testnet

Gauntlet bounty platform deployed to QMS Testnet (chain 19480). This branch is the QMS version; the Arc version stays on the original repo and is untouched. No Arc Studio logo, badge, or attribution in this version.

## Contracts

- GauntletEscrow: `0x4AB78c102448A15043C8a74dd881de2E37D9CAb2`
  https://testnet.qmsscan.io/address/0x4AB78c102448A15043C8a74dd881de2E37D9CAb2
- Test USDC (6 decimals, open mint): `0xb0e1dc5754D17B3afA3e264D4Ad092d99d5DF103`
- Deployer / owner: `0x6566093770d83938A949D5BfC098872089173603` (airdrop-agent wallet e0)
- RPC: https://rpc.testnet.qms.finance
- Explorer: https://testnet.qmsscan.io

## Proof of flow (bounty #1)

Host funded a 5 test USDC prize into escrow, a maker submitted an entry, the host scored it 900, and after the deadline finalize paid the maker exactly 5 USDC. Bounty status Finalized.

- Deploy escrow: `0xbb05336e8e4a7e2fb24d9907752c2fc666ffe19e429a303dec4e9d8283239610`
- Create bounty: `0x4b4094578adc5976e0b9415ae3f6826d515adaaffbe3b87443570ce54c01dc0c`
- Submit entry: `0xdb131409fd64e88b9064fb96b41cf83ee4f14d4932af45c43afb50b29a7947f7`
- Score entry: `0xdf502d4914c81a91ae0dbf30b9e7b3dad215650e6b109826f1adaedb452ce795`
- Finalize / payout: `0x7bc9ed2cf5900bddfeaf1f741bfc6d6e9a1bf73d2bca5035dab149f9029db17b`

Full record: `contracts/qms-deployment.json`.

## Run the frontend

```bash
bun install
bun run dev
```

Production build: `./node_modules/.bin/vite build` (verified, serves QMS Testnet UI).

Optional env: `VITE_ESCROW_ADDRESS` overrides the escrow address; it defaults to the QMS deployment above.

## Use it

1. Connect a wallet and switch to QMS Testnet (chain 19480). Gas token is QMS from the QMS testnet faucet.
2. Get test USDC: the token is open mint, call `mint(address,uint256)` on the test USDC contract.
3. Create a bounty, fund the prize pool into escrow, makers submit entries, score them, then finalize after the deadline to pay winners onchain.
