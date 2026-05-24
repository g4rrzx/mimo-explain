import { NextRequest, NextResponse } from 'next/server'

interface FunctionInfo {
  name: string
  visibility: string
  mutability: string
  description: string
  parameters: string[]
  accessControl: string
}

interface MoneyFlow {
  direction: 'in' | 'out' | 'internal'
  description: string
  function: string
}

interface RiskIndicator {
  level: 'High' | 'Medium' | 'Low'
  description: string
}

interface ExplainResult {
  summary: string
  contractType: string
  functions: FunctionInfo[]
  accessControl: { role: string; permissions: string[] }[]
  moneyFlows: MoneyFlow[]
  risks: RiskIndicator[]
  architecture: string[]
}

function analyzeContract(code: string): ExplainResult {
  const lines = code.split('\n')
  const functions: FunctionInfo[] = []
  const moneyFlows: MoneyFlow[] = []
  const risks: RiskIndicator[] = []
  const accessRoles: Map<string, string[]> = new Map()
  const architecture: string[] = []

  // Detect contract type
  let contractType = 'Generic Contract'
  if (code.includes('ERC20') || (code.includes('transfer') && code.includes('approve') && code.includes('allowance'))) {
    contractType = 'ERC-20 Token'
  } else if (code.includes('ERC721') || code.includes('tokenURI') || code.includes('ownerOf')) {
    contractType = 'ERC-721 NFT'
  } else if (code.includes('stake') || code.includes('Staking')) {
    contractType = 'Staking Contract'
  } else if (code.includes('swap') || code.includes('liquidity')) {
    contractType = 'DEX / AMM'
  } else if (code.includes('Governor') || code.includes('proposal')) {
    contractType = 'Governance'
  } else if (code.includes('proxy') || code.includes('delegatecall')) {
    contractType = 'Proxy / Upgradeable'
  }

  // Parse functions
  const funcRegex = /function\s+(\w+)\s*\(([^)]*)\)\s*(public|external|internal|private)?\s*(view|pure|payable)?\s*(returns\s*\([^)]*\))?\s*\{?/g
  let match
  while ((match = funcRegex.exec(code)) !== null) {
    const name = match[1]
    const params = match[2] ? match[2].split(',').map(p => p.trim()).filter(Boolean) : []
    const visibility = match[3] || 'public'
    const mutability = match[4] || ''

    // Detect access control
    let accessControl = 'none'
    const funcLine = lines.findIndex(l => l.includes(`function ${name}`))
    const funcBody = lines.slice(funcLine, Math.min(funcLine + 15, lines.length)).join(' ')
    
    if (funcBody.includes('onlyOwner') || funcBody.includes('msg.sender == owner')) {
      accessControl = 'Owner only'
      if (!accessRoles.has('Owner')) accessRoles.set('Owner', [])
      accessRoles.get('Owner')!.push(`Can call ${name}()`)
    } else if (funcBody.includes('onlyAdmin')) {
      accessControl = 'Admin only'
      if (!accessRoles.has('Admin')) accessRoles.set('Admin', [])
      accessRoles.get('Admin')!.push(`Can call ${name}()`)
    } else if (visibility === 'public' || visibility === 'external') {
      if (!accessRoles.has('Anyone')) accessRoles.set('Anyone', [])
      accessRoles.get('Anyone')!.push(`Can call ${name}()`)
    }

    // Generate description
    let description = describeFunction(name, params, mutability, funcBody)

    functions.push({ name, visibility, mutability, description, parameters: params, accessControl })

    // Detect money flows
    if (mutability === 'payable' || funcBody.includes('msg.value')) {
      moneyFlows.push({ direction: 'in', description: `ETH received via ${name}()`, function: name })
    }
    if (funcBody.includes('.transfer(') || funcBody.includes('.call{value:') || funcBody.includes('.send(')) {
      moneyFlows.push({ direction: 'out', description: `ETH sent out via ${name}()`, function: name })
    }
  }

  // Detect risks
  if (code.includes('selfdestruct') || code.includes('suicide')) {
    risks.push({ level: 'High', description: 'Contract can be permanently destroyed (selfdestruct). All funds would be lost.' })
  }
  if (code.includes('delegatecall')) {
    risks.push({ level: 'High', description: 'Uses delegatecall — execution context can be manipulated if target is untrusted.' })
  }
  if (accessRoles.has('Owner') && (accessRoles.get('Owner')!.length > 2)) {
    risks.push({ level: 'Medium', description: 'High centralization: Owner has multiple privileged functions. Single point of failure.' })
  }
  if (code.includes('mint') && !code.includes('maxSupply') && !code.includes('cap')) {
    risks.push({ level: 'Medium', description: 'Unlimited minting capability detected. No supply cap enforced.' })
  }
  if (!code.includes('event ')) {
    risks.push({ level: 'Low', description: 'No events emitted. Off-chain monitoring and indexing will be difficult.' })
  }
  if (code.includes('block.timestamp') || code.includes('block.number')) {
    risks.push({ level: 'Low', description: 'Relies on block variables for logic. Minor manipulation possible by miners.' })
  }

  // Architecture
  const inheritMatch = code.match(/contract\s+\w+\s+is\s+([^{]+)/)
  if (inheritMatch) {
    architecture.push(`Inherits from: ${inheritMatch[1].trim()}`)
  }
  let importMatch2
  const importRegex = /import\s+.*["']([^"']+)["']/g
  while ((importMatch2 = importRegex.exec(code)) !== null) {
    architecture.push(`Imports: ${importMatch2[1]}`)
  }
  if (code.includes('interface ')) architecture.push('Defines custom interface(s)')
  if (code.includes('library ')) architecture.push('Uses library pattern')
  if (code.includes('modifier ')) architecture.push('Uses custom modifiers for access control')

  // Build access control array
  const accessControl = Array.from(accessRoles.entries()).map(([role, permissions]) => ({ role, permissions }))

  // Generate summary
  const summary = generateSummary(contractType, functions, moneyFlows, accessRoles)

  return { summary, contractType, functions, accessControl, moneyFlows, risks, architecture }
}

function describeFunction(name: string, params: string[], mutability: string, body: string): string {
  // Smart descriptions based on common patterns
  if (name === 'transfer') return 'Transfers tokens from the caller to another address. Checks sufficient balance before executing.'
  if (name === 'approve') return 'Grants permission to a spender address to transfer tokens on behalf of the caller.'
  if (name === 'transferFrom') return 'Transfers tokens from one address to another using a pre-approved allowance.'
  if (name === 'mint') return 'Creates new tokens and assigns them to an address. Increases total supply.'
  if (name === 'burn') return 'Destroys tokens from an address. Decreases total supply permanently.'
  if (name === 'stake') return 'Locks tokens/ETH into the contract for staking rewards. Increases user\'s staked balance.'
  if (name === 'withdraw') return 'Removes staked tokens/ETH from the contract back to the user.'
  if (name === 'claimReward' || name === 'claim') return 'Claims accumulated staking/farming rewards for the caller.'
  if (name === 'deposit') return 'Accepts ETH or tokens into the contract. Updates user balance.'
  if (name === 'setRewardRate') return 'Updates the reward distribution rate. Admin-controlled parameter.'
  
  // Generic description
  let desc = `${mutability === 'view' ? 'Reads' : mutability === 'pure' ? 'Computes' : 'Executes'} `
  if (body.includes('require(')) desc += 'with validation checks. '
  if (params.length > 0) desc += `Takes ${params.length} parameter(s). `
  if (body.includes('emit ')) desc += 'Emits event on success.'
  return desc || `Performs ${name} operation.`
}

function generateSummary(type: string, fns: FunctionInfo[], flows: MoneyFlow[], roles: Map<string, string[]>): string {
  let summary = ''
  
  switch (type) {
    case 'ERC-20 Token':
      summary = 'This is an ERC-20 compatible token contract that implements the standard token interface. It allows users to transfer tokens, approve spending allowances, and check balances. '
      break
    case 'Staking Contract':
      summary = 'This is a staking contract that allows users to lock their assets to earn rewards over time. It implements a reward distribution mechanism based on staking duration and amount. '
      break
    case 'ERC-721 NFT':
      summary = 'This is an NFT (Non-Fungible Token) contract following the ERC-721 standard. Each token is unique and can be owned, transferred, and approved individually. '
      break
    case 'DEX / AMM':
      summary = 'This is a decentralized exchange or automated market maker contract that facilitates token swaps and liquidity provision. '
      break
    default:
      summary = 'This smart contract implements custom on-chain logic. '
  }

  summary += `It contains ${fns.length} function(s)`
  if (flows.length > 0) summary += `, handles ${flows.length} money flow(s)`
  if (roles.has('Owner')) summary += `, and has owner-controlled administrative functions`
  summary += '.'

  return summary
}

export async function POST(request: NextRequest) {
  try {
    const { code } = await request.json()
    if (!code || typeof code !== 'string') {
      return NextResponse.json({ error: 'Invalid code input' }, { status: 400 })
    }
    if (code.length > 50000) {
      return NextResponse.json({ error: 'Code too long. Max 50,000 characters.' }, { status: 400 })
    }

    const result = analyzeContract(code)
    return NextResponse.json(result)
  } catch (error) {
    console.error('Explain error:', error)
    return NextResponse.json({ error: 'Explanation failed' }, { status: 500 })
  }
}
