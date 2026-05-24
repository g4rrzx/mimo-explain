'use client'

import { useState } from 'react'
import Link from 'next/link'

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

export default function ExplainPage() {
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ExplainResult | null>(null)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState<'summary' | 'functions' | 'access' | 'money' | 'risks'>('summary')

  const handleExplain = async () => {
    if (!code.trim()) {
      setError('Please paste your Solidity code')
      return
    }
    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await fetch('/api/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code })
      })
      if (!response.ok) throw new Error('Explanation failed')
      const data = await response.json()
      setResult(data)
    } catch {
      setError('Failed to explain contract. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'High': return 'text-red-400 bg-red-500/10 border-red-500/30'
      case 'Medium': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30'
      case 'Low': return 'text-green-400 bg-green-500/10 border-green-500/30'
      default: return 'text-slate-400'
    }
  }

  const getFlowIcon = (direction: string) => {
    switch (direction) {
      case 'in': return '📥'
      case 'out': return '📤'
      case 'internal': return '🔄'
      default: return '•'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950">
      <header className="border-b border-blue-500/20 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">ME</span>
            </div>
            <span className="text-white font-semibold text-xl">MiMo Explain</span>
          </Link>
          <div className="text-blue-300 text-sm">Powered by Xiaomi MiMo AI</div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-2">Contract Explainer</h1>
          <p className="text-slate-400 mb-8">Paste Solidity code to get a plain-English breakdown</p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Input */}
            <div className="space-y-4">
              <div className="bg-slate-900/50 border border-blue-500/20 rounded-xl p-6 backdrop-blur-sm">
                <label className="block text-white font-semibold mb-3">Solidity Code</label>
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="// Paste your Solidity contract here..."
                  className="w-full h-96 bg-slate-950 border border-slate-700 rounded-lg p-4 text-slate-300 font-mono text-sm focus:outline-none focus:border-blue-500 resize-none"
                />
                {error && (
                  <div className="mt-3 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">{error}</div>
                )}
                <button
                  onClick={handleExplain}
                  disabled={loading}
                  className="mt-4 w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 disabled:from-slate-700 disabled:to-slate-700 text-white rounded-lg font-semibold transition-all shadow-lg shadow-blue-500/50 disabled:shadow-none"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Analyzing...
                    </span>
                  ) : 'Explain Contract'}
                </button>
              </div>

              {/* Examples */}
              <div className="bg-slate-900/50 border border-blue-500/20 rounded-xl p-6 backdrop-blur-sm">
                <h3 className="text-white font-semibold mb-3">Quick Examples</h3>
                <div className="space-y-2">
                  <button onClick={() => setCode(EXAMPLE_ERC20)} className="w-full text-left px-4 py-2 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 rounded-lg text-slate-300 text-sm transition-colors">
                    ERC-20 Token Contract
                  </button>
                  <button onClick={() => setCode(EXAMPLE_STAKING)} className="w-full text-left px-4 py-2 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 rounded-lg text-slate-300 text-sm transition-colors">
                    Staking Contract
                  </button>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="space-y-4">
              {!result && !loading && (
                <div className="bg-slate-900/50 border border-blue-500/20 rounded-xl p-12 backdrop-blur-sm text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">📖</span>
                  </div>
                  <p className="text-slate-400">Paste Solidity code and click &quot;Explain Contract&quot; to get started</p>
                </div>
              )}

              {result && (
                <>
                  {/* Tabs */}
                  <div className="flex gap-1 bg-slate-900/50 border border-blue-500/20 rounded-xl p-1 backdrop-blur-sm">
                    {(['summary', 'functions', 'access', 'money', 'risks'] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          activeTab === tab ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {tab === 'summary' && '📖 Summary'}
                        {tab === 'functions' && '🔧 Functions'}
                        {tab === 'access' && '🔐 Access'}
                        {tab === 'money' && '💰 Money'}
                        {tab === 'risks' && '⚠️ Risks'}
                      </button>
                    ))}
                  </div>

                  {/* Tab Content */}
                  <div className="bg-slate-900/50 border border-blue-500/20 rounded-xl p-6 backdrop-blur-sm">
                    {activeTab === 'summary' && (
                      <div>
                        <div className="flex items-center gap-2 mb-4">
                          <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-300 text-sm">{result.contractType}</span>
                        </div>
                        <p className="text-slate-300 leading-relaxed mb-6">{result.summary}</p>
                        {result.architecture.length > 0 && (
                          <div>
                            <h4 className="text-white font-semibold mb-2">Architecture</h4>
                            <ul className="space-y-1">
                              {result.architecture.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2 text-slate-400 text-sm">
                                  <span className="text-blue-400">→</span> {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}

                    {activeTab === 'functions' && (
                      <div className="space-y-3 max-h-[500px] overflow-y-auto">
                        {result.functions.map((fn, idx) => (
                          <div key={idx} className="bg-slate-950/50 border border-slate-700 rounded-lg p-4">
                            <div className="flex items-center gap-2 mb-2">
                              <code className="text-cyan-400 font-mono text-sm font-semibold">{fn.name}()</code>
                              <span className="px-2 py-0.5 bg-slate-800 rounded text-xs text-slate-400">{fn.visibility}</span>
                              {fn.mutability && <span className="px-2 py-0.5 bg-slate-800 rounded text-xs text-slate-400">{fn.mutability}</span>}
                            </div>
                            <p className="text-slate-300 text-sm mb-2">{fn.description}</p>
                            {fn.accessControl !== 'none' && (
                              <div className="text-xs text-yellow-400">🔐 {fn.accessControl}</div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {activeTab === 'access' && (
                      <div className="space-y-4">
                        {result.accessControl.map((role, idx) => (
                          <div key={idx} className="bg-slate-950/50 border border-slate-700 rounded-lg p-4">
                            <h4 className="text-white font-semibold mb-2">{role.role}</h4>
                            <ul className="space-y-1">
                              {role.permissions.map((perm, pidx) => (
                                <li key={pidx} className="text-slate-400 text-sm flex items-start gap-2">
                                  <span className="text-green-400">✓</span> {perm}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeTab === 'money' && (
                      <div className="space-y-3">
                        {result.moneyFlows.length === 0 ? (
                          <p className="text-slate-400 text-center py-4">No ETH/token flows detected in this contract</p>
                        ) : (
                          result.moneyFlows.map((flow, idx) => (
                            <div key={idx} className="bg-slate-950/50 border border-slate-700 rounded-lg p-4 flex items-start gap-3">
                              <span className="text-2xl">{getFlowIcon(flow.direction)}</span>
                              <div>
                                <div className="text-white text-sm font-semibold">{flow.description}</div>
                                <div className="text-slate-500 text-xs">via {flow.function}()</div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    )}

                    {activeTab === 'risks' && (
                      <div className="space-y-3">
                        {result.risks.length === 0 ? (
                          <p className="text-green-400 text-center py-4">✅ No significant risks detected</p>
                        ) : (
                          result.risks.map((risk, idx) => (
                            <div key={idx} className={`border rounded-lg p-4 ${getRiskColor(risk.level)}`}>
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-semibold text-sm">{risk.level} Risk</span>
                              </div>
                              <p className="text-sm opacity-90">{risk.description}</p>
                            </div>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const EXAMPLE_ERC20 = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SimpleToken {
    string public name = "MiMo Token";
    string public symbol = "MIMO";
    uint8 public decimals = 18;
    uint256 public totalSupply;
    
    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;
    
    address public owner;
    
    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);
    
    constructor(uint256 _initialSupply) {
        owner = msg.sender;
        totalSupply = _initialSupply * 10 ** decimals;
        balanceOf[msg.sender] = totalSupply;
    }
    
    function transfer(address to, uint256 amount) public returns (bool) {
        require(balanceOf[msg.sender] >= amount, "Insufficient balance");
        balanceOf[msg.sender] -= amount;
        balanceOf[to] += amount;
        emit Transfer(msg.sender, to, amount);
        return true;
    }
    
    function approve(address spender, uint256 amount) public returns (bool) {
        allowance[msg.sender][spender] = amount;
        emit Approval(msg.sender, spender, amount);
        return true;
    }
    
    function transferFrom(address from, address to, uint256 amount) public returns (bool) {
        require(balanceOf[from] >= amount, "Insufficient balance");
        require(allowance[from][msg.sender] >= amount, "Insufficient allowance");
        balanceOf[from] -= amount;
        balanceOf[to] += amount;
        allowance[from][msg.sender] -= amount;
        emit Transfer(from, to, amount);
        return true;
    }
    
    function mint(uint256 amount) public {
        require(msg.sender == owner, "Only owner");
        totalSupply += amount;
        balanceOf[owner] += amount;
        emit Transfer(address(0), owner, amount);
    }
}`

const EXAMPLE_STAKING = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract StakingPool {
    address public owner;
    address public rewardToken;
    uint256 public rewardRate = 100; // tokens per block
    uint256 public lastUpdateBlock;
    uint256 public rewardPerTokenStored;
    uint256 public totalStaked;
    
    mapping(address => uint256) public stakedBalance;
    mapping(address => uint256) public rewards;
    mapping(address => uint256) public userRewardPerTokenPaid;
    
    event Staked(address indexed user, uint256 amount);
    event Withdrawn(address indexed user, uint256 amount);
    event RewardClaimed(address indexed user, uint256 reward);
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }
    
    modifier updateReward(address account) {
        rewardPerTokenStored = rewardPerToken();
        lastUpdateBlock = block.number;
        if (account != address(0)) {
            rewards[account] = earned(account);
            userRewardPerTokenPaid[account] = rewardPerTokenStored;
        }
        _;
    }
    
    constructor(address _rewardToken) {
        owner = msg.sender;
        rewardToken = _rewardToken;
        lastUpdateBlock = block.number;
    }
    
    function rewardPerToken() public view returns (uint256) {
        if (totalStaked == 0) return rewardPerTokenStored;
        return rewardPerTokenStored + 
            ((block.number - lastUpdateBlock) * rewardRate * 1e18) / totalStaked;
    }
    
    function earned(address account) public view returns (uint256) {
        return (stakedBalance[account] * 
            (rewardPerToken() - userRewardPerTokenPaid[account])) / 1e18 + rewards[account];
    }
    
    function stake() public payable updateReward(msg.sender) {
        require(msg.value > 0, "Cannot stake 0");
        totalStaked += msg.value;
        stakedBalance[msg.sender] += msg.value;
        emit Staked(msg.sender, msg.value);
    }
    
    function withdraw(uint256 amount) public updateReward(msg.sender) {
        require(stakedBalance[msg.sender] >= amount, "Insufficient stake");
        totalStaked -= amount;
        stakedBalance[msg.sender] -= amount;
        payable(msg.sender).transfer(amount);
        emit Withdrawn(msg.sender, amount);
    }
    
    function claimReward() public updateReward(msg.sender) {
        uint256 reward = rewards[msg.sender];
        if (reward > 0) {
            rewards[msg.sender] = 0;
            // Transfer reward tokens
            emit RewardClaimed(msg.sender, reward);
        }
    }
    
    function setRewardRate(uint256 _rate) public onlyOwner {
        rewardRate = _rate;
    }
}`
