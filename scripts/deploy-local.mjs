// Deploys Adashe.sol to a local Anvil/Hardhat node (http://127.0.0.1:8545) using
// one of the well-known deterministic dev private keys. Local dev use only.
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import solc from 'solc'
import { createPublicClient, createWalletClient, http, parseEther } from 'viem'
import { privateKeyToAccount } from 'viem/accounts'
import { hardhat } from 'viem/chains'

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const contractPath = path.join(rootDir, 'contracts', 'Adashe.sol')
const source = readFileSync(contractPath, 'utf8')

const input = {
  language: 'Solidity',
  sources: { 'Adashe.sol': { content: source } },
  settings: {
    outputSelection: { '*': { '*': ['abi', 'evm.bytecode.object'] } },
  },
}

const output = JSON.parse(solc.compile(JSON.stringify(input)))
const errors = (output.errors ?? []).filter((e) => e.severity === 'error')
if (errors.length > 0) {
  for (const err of errors) console.error(err.formattedMessage)
  process.exit(1)
}

const contract = output.contracts['Adashe.sol']['Adashe']
const abi = contract.abi
const bytecode = `0x${contract.evm.bytecode.object}`

// Anvil/Hardhat default deterministic dev key #0 — publicly known, local-only.
const DEV_PRIVATE_KEY = '0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80'
const account = privateKeyToAccount(DEV_PRIVATE_KEY)

const publicClient = createPublicClient({ chain: hardhat, transport: http('http://127.0.0.1:8545') })
const walletClient = createWalletClient({ account, chain: hardhat, transport: http('http://127.0.0.1:8545') })

const MAX_PEOPLE = 5
const AMOUNT_PER_HEAD = parseEther('0.01')
const DURATION_SECONDS = 30n * 24n * 60n * 60n // 30 days

const hash = await walletClient.deployContract({
  abi,
  bytecode,
  args: [MAX_PEOPLE, AMOUNT_PER_HEAD, DURATION_SECONDS],
})

const receipt = await publicClient.waitForTransactionReceipt({ hash })

console.log('Deployed Adashe to:', receipt.contractAddress)
console.log('Deployer:', account.address)
console.log('Constructor args:', {
  maxPeople: MAX_PEOPLE,
  amountPerHead: '0.01 ETH',
  duration: `${DURATION_SECONDS}s (30 days)`,
})
