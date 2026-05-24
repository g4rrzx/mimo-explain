import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950">
      {/* Header */}
      <header className="border-b border-blue-500/20 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">ME</span>
            </div>
            <span className="text-white font-semibold text-xl">MiMo Explain</span>
          </div>
          <Link 
            href="/explain"
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            Try It Now
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block mb-4 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full">
            <span className="text-blue-300 text-sm font-medium">Powered by Xiaomi MiMo AI</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Understand Any
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Smart Contract
            </span>
          </h1>
          
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Paste Solidity code and get instant plain-English explanations. 
            Function breakdowns, access control maps, money flow diagrams — all in seconds.
          </p>
          
          <div className="flex gap-4 justify-center">
            <Link 
              href="/explain"
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg font-semibold text-lg transition-all shadow-lg shadow-blue-500/50"
            >
              Explain a Contract
            </Link>
            <a 
              href="#how-it-works"
              className="px-8 py-4 bg-slate-800/50 hover:bg-slate-800 text-white rounded-lg font-semibold text-lg transition-colors border border-slate-700"
            >
              How It Works
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-slate-900/50 border border-blue-500/20 rounded-xl p-6 text-center backdrop-blur-sm">
            <div className="text-4xl font-bold text-blue-400 mb-2">5</div>
            <div className="text-slate-300">Analysis Layers</div>
          </div>
          <div className="bg-slate-900/50 border border-blue-500/20 rounded-xl p-6 text-center backdrop-blur-sm">
            <div className="text-4xl font-bold text-cyan-400 mb-2">&lt;15s</div>
            <div className="text-slate-300">Explanation Time</div>
          </div>
          <div className="bg-slate-900/50 border border-blue-500/20 rounded-xl p-6 text-center backdrop-blur-sm">
            <div className="text-4xl font-bold text-blue-400 mb-2">Free</div>
            <div className="text-slate-300">No Signup Needed</div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-4">How It Works</h2>
          <p className="text-slate-400 text-center mb-12 text-lg">Three steps to understand any contract</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">1</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Paste Code</h3>
              <p className="text-slate-400">Drop your Solidity contract or paste a verified contract address</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">2</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">AI Analyzes</h3>
              <p className="text-slate-400">MiMo AI breaks down the contract into understandable components</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">3</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Read Report</h3>
              <p className="text-slate-400">Get plain-English explanations, diagrams, and risk assessments</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-12">What You Get</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/50 border border-blue-500/20 rounded-xl p-6 backdrop-blur-sm hover:border-blue-500/40 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-xl">📖</span>
                </div>
                <h3 className="text-lg font-semibold text-white">Plain English Summary</h3>
              </div>
              <p className="text-slate-400">What does this contract do? Explained like you&apos;re reading documentation, not bytecode.</p>
            </div>

            <div className="bg-slate-900/50 border border-blue-500/20 rounded-xl p-6 backdrop-blur-sm hover:border-blue-500/40 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-xl">🔧</span>
                </div>
                <h3 className="text-lg font-semibold text-white">Function Breakdown</h3>
              </div>
              <p className="text-slate-400">Every function explained: what it does, who can call it, what it changes.</p>
            </div>

            <div className="bg-slate-900/50 border border-blue-500/20 rounded-xl p-6 backdrop-blur-sm hover:border-blue-500/40 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-xl">🔐</span>
                </div>
                <h3 className="text-lg font-semibold text-white">Access Control Map</h3>
              </div>
              <p className="text-slate-400">Who has power? Owner-only functions, role-based access, and privilege levels visualized.</p>
            </div>

            <div className="bg-slate-900/50 border border-blue-500/20 rounded-xl p-6 backdrop-blur-sm hover:border-blue-500/40 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-xl">💰</span>
                </div>
                <h3 className="text-lg font-semibold text-white">Money Flow Analysis</h3>
              </div>
              <p className="text-slate-400">Where does ETH/tokens go? Deposits, withdrawals, fees, and fund routing mapped out.</p>
            </div>

            <div className="bg-slate-900/50 border border-blue-500/20 rounded-xl p-6 backdrop-blur-sm hover:border-blue-500/40 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-xl">⚠️</span>
                </div>
                <h3 className="text-lg font-semibold text-white">Risk Indicators</h3>
              </div>
              <p className="text-slate-400">Red flags highlighted: centralization risks, upgrade patterns, and trust assumptions.</p>
            </div>

            <div className="bg-slate-900/50 border border-blue-500/20 rounded-xl p-6 backdrop-blur-sm hover:border-blue-500/40 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-xl">🏗️</span>
                </div>
                <h3 className="text-lg font-semibold text-white">Architecture Overview</h3>
              </div>
              <p className="text-slate-400">Contract inheritance, external dependencies, and interaction patterns at a glance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-900/50 to-cyan-900/50 border border-blue-500/30 rounded-2xl p-12 text-center backdrop-blur-sm">
          <h2 className="text-4xl font-bold text-white mb-4">Stop Reading Raw Solidity</h2>
          <p className="text-slate-300 text-lg mb-8">Let AI explain what the contract actually does — in plain English.</p>
          <Link 
            href="/explain"
            className="inline-block px-10 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg font-semibold text-lg transition-all shadow-lg shadow-blue-500/50"
          >
            Try MiMo Explain
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-blue-500/20 py-8">
        <div className="container mx-auto px-4 text-center text-slate-400">
          <p className="mb-2">Built with Xiaomi MiMo AI • Open Source • MIT License</p>
          <p className="text-sm">Making smart contracts accessible to everyone.</p>
        </div>
      </footer>
    </div>
  )
}
