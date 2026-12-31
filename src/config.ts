/**
 * wagmi configuration — Gauntlet on QMS Testnet
 */

import { http, createConfig } from 'wagmi'
import { mainnet } from 'wagmi/chains'
import { defineChain } from 'viem'
import { injected, coinbaseWallet } from 'wagmi/connectors'
import { registerChain } from './tracing'

export const qmsTestnet = defineChain({
  id: 19480,
  name: 'QMS Testnet',
  nativeCurrency: { name: 'QMS', symbol: 'QMS', decimals: 18 },
  rpcUrls: { default: { http: ['https://rpc.testnet.qms.finance'] } },
  blockExplorers: { default: { name: 'QMSscan', url: 'https://testnet.qmsscan.io' } },
  testnet: true,
})

registerChain(qmsTestnet.id, qmsTestnet.rpcUrls.default.http[0])

export const config = createConfig({
  chains: [qmsTestnet, mainnet], // mainnet needed for ENS resolution
  connectors: [injected(), coinbaseWallet({ appName: 'Gauntlet' })],
  transports: {
    [qmsTestnet.id]: http(),
    [mainnet.id]: http(), // ENS resolution uses mainnet
  },
})
