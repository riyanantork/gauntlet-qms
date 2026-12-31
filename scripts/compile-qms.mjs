import solc from 'solc'
import { readFileSync, writeFileSync, mkdirSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const input = {
  language: 'Solidity',
  sources: {
    'contracts/GauntletEscrow.sol': {
      content: readFileSync(join(root, 'contracts/GauntletEscrow.sol'), 'utf8'),
    },
  },
  settings: {
    optimizer: { enabled: true, runs: 200 },
    evmVersion: 'cancun',
    outputSelection: { '*': { '*': ['abi', 'evm.bytecode.object'] } },
  },
}
function findImports(path) {
  try {
    if (path.startsWith('@openzeppelin/')) {
      return { contents: readFileSync(join(root, 'node_modules', path), 'utf8') }
    }
    return { contents: readFileSync(join(root, path), 'utf8') }
  } catch (e) {
    return { error: String(e) }
  }
}
const out = JSON.parse(solc.compile(JSON.stringify(input), { import: findImports }))
const errors = (out.errors || []).filter((e) => e.severity === 'error')
if (errors.length) {
  console.error(errors.map((e) => e.formattedMessage).join('\n'))
  process.exit(1)
}
const c = out.contracts['contracts/GauntletEscrow.sol'].GauntletEscrow
mkdirSync(join(root, 'contracts/out'), { recursive: true })
writeFileSync(
  join(root, 'contracts/out/GauntletEscrow.json'),
  JSON.stringify({ abi: c.abi, bytecode: '0x' + c.evm.bytecode.object }, null, 2),
)
console.log('compiled, bytecode bytes', c.evm.bytecode.object.length / 2)
