export default function NeuroxLandingPage() {
  return (
    <div className="min-h-screen bg-[#050816] text-white overflow-x-hidden relative font-sans">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#7c3aed33,transparent_30%),radial-gradient(circle_at_bottom,#06b6d433,transparent_35%)]" />
      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Floating Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-fuchsia-500/20 rounded-full blur-3xl animate-pulse" />

      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl border-b border-white/10 bg-[#050816]/70">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">
          <div className="text-4xl font-black tracking-wider bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent cursor-pointer hover:scale-105 transition duration-300">
            NEUROX
          </div>

          <nav className="hidden md:flex gap-10 text-lg text-white/80">
            {['Marketplace', 'Gaming', 'Socials', 'Community', 'Blog'].map((item) => (
              <a
                key={item}
                href="#"
                className="relative group hover:text-white transition-all duration-300"
              >
                {item}
                <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-fuchsia-500 group-hover:w-full transition-all duration-500" />
              </a>
            ))}
          </nav>

          <button className="px-6 py-3 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-cyan-400 shadow-[0_0_40px_rgba(34,211,238,0.5)] hover:scale-105 hover:shadow-[0_0_60px_rgba(217,70,239,0.8)] transition-all duration-300 font-bold tracking-wide">
            CONNECT WALLET
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative max-w-7xl mx-auto px-6 pt-20 pb-24">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-[fadeIn_1s_ease]">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 text-cyan-300 text-sm backdrop-blur-lg">
              ⚡ AI Powered Gaming Marketplace
            </div>

            <h1 className="text-6xl md:text-7xl font-black leading-tight">
              Buy, Sell & Trade
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-fuchsia-500 bg-clip-text text-transparent">
                Digital Assets
              </span>
            </h1>

            <p className="text-white/60 text-lg leading-relaxed max-w-xl">
              Futuristic marketplace for gamers, creators and streamers. Trade verified accounts, AI-assisted valuations and social influence assets with next generation UI/UX.
            </p>

            <div className="flex flex-wrap gap-5">
              <button className="px-8 py-4 rounded-3xl bg-gradient-to-r from-cyan-500 to-blue-500 font-bold text-lg hover:scale-105 transition-all duration-300 shadow-[0_0_50px_rgba(34,211,238,0.5)]">
                EXPLORE MARKET
              </button>

              <button className="px-8 py-4 rounded-3xl border border-white/20 backdrop-blur-xl hover:bg-white/10 hover:scale-105 transition-all duration-300">
                WATCH DEMO
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-5 pt-8">
              {[
                ['2.1M+', 'Live Trades'],
                ['1.4M', 'Active Users'],
                ['8K+', 'Listings'],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="p-5 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="text-3xl font-black text-cyan-300">{value}</div>
                  <div className="text-white/50 mt-2">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content */}
          <div className="relative h-[700px] flex items-center justify-center">
            {/* AI Orb */}
            <div className="absolute w-[360px] h-[360px] rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 blur-3xl opacity-40 animate-pulse" />

            <div className="relative w-[320px] h-[320px] rounded-full border border-white/20 backdrop-blur-xl bg-white/5 flex flex-col items-center justify-center shadow-[0_0_120px_rgba(168,85,247,0.5)] hover:scale-105 transition-all duration-500 group">
              <div className="absolute inset-0 rounded-full border-4 border-dashed border-cyan-400/40 animate-spin [animation-duration:14s]" />
              <div className="text-6xl font-black bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">
                AI
              </div>
              <div className="text-4xl font-black mt-2">AGENT</div>
              <p className="text-white/60 text-center mt-4 px-10">
                AI-assisted valuation & trade engine
              </p>
            </div>

            {/* Floating Cards */}
            <div className="absolute top-10 left-0 p-5 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/10 w-56 hover:scale-105 transition-all duration-300 shadow-2xl">
              <div className="text-xl font-bold">VALORANT LVL 100</div>
              <div className="text-white/50 mt-1">Challenger</div>
              <div className="mt-4 text-3xl font-black text-green-400">$1,500</div>
            </div>

            <div className="absolute bottom-24 left-6 p-6 rounded-[2rem] border border-cyan-400/20 bg-[#0c1128]/80 backdrop-blur-xl w-64 hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(34,211,238,0.4)] transition-all duration-300">
              <div className="text-5xl font-black text-center bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
                BUY
              </div>
              <p className="text-center text-white/60 mt-4">Explore Premium Accounts</p>
            </div>

            <div className="absolute bottom-24 right-0 p-6 rounded-[2rem] border border-fuchsia-400/20 bg-[#0c1128]/80 backdrop-blur-xl w-64 hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(217,70,239,0.4)] transition-all duration-300">
              <div className="text-5xl font-black text-center bg-gradient-to-r from-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
                SELL
              </div>
              <p className="text-center text-white/60 mt-4">List Your Verified Assets</p>
            </div>

            <div className="absolute top-24 right-0 p-6 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/10 w-64 hover:scale-105 transition-all duration-300">
              <div className="text-white/50 text-sm">IG: 1.2M FOLLOWERS</div>
              <div className="mt-2 text-2xl font-black">Tech Niche</div>
              <div className="mt-4 text-3xl font-black text-green-400">$7,800</div>
            </div>
          </div>
        </div>
      </section>

      {/* Infinite Carousel */}
      <section className="relative py-10 overflow-hidden border-y border-white/10 bg-white/[0.03] backdrop-blur-xl">
        <div className="flex gap-8 whitespace-nowrap animate-[marquee_25s_linear_infinite]">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="min-w-[260px] p-5 rounded-3xl border border-white/10 bg-[#0b1227]/80 backdrop-blur-xl hover:scale-105 transition-all duration-300"
            >
              <div className="h-40 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-fuchsia-500/20 mb-5" />
              <div className="text-2xl font-bold">Featured Asset #{i + 1}</div>
              <div className="text-white/50 mt-2">Cyberpunk Marketplace</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-28">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-black bg-gradient-to-r from-cyan-300 to-fuchsia-500 bg-clip-text text-transparent inline-block">
            FUTURE FEATURES
          </h2>
          <p className="text-white/50 mt-5 max-w-2xl mx-auto text-lg">
            Immersive futuristic interactions crafted with cyberpunk aesthetics and fluid micro animations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
          {[
            '3D Motion',
            'Interactive Cards',
            'Parallax Effects',
            'Smooth Transitions',
            'Cursor FX',
            'Hover Animations',
            'AI Assistance',
            'Infinite Scroll',
          ].map((feature) => (
            <div
              key={feature}
              className="group p-8 rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl hover:-translate-y-4 hover:border-cyan-400/40 transition-all duration-500 relative overflow-hidden"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-cyan-500/10 to-fuchsia-500/10" />
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-fuchsia-500 mb-6 flex items-center justify-center text-2xl font-black shadow-[0_0_30px_rgba(34,211,238,0.4)]">
                  ⚡
                </div>
                <h3 className="text-2xl font-bold mb-3">{feature}</h3>
                <p className="text-white/50 leading-relaxed">
                  Ultra smooth interaction system with premium cyber UI animations.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 px-6">
        <div className="max-w-5xl mx-auto rounded-[3rem] border border-white/10 bg-gradient-to-br from-cyan-500/10 to-fuchsia-500/10 backdrop-blur-2xl p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle,#ffffff10,transparent_60%)]" />

          <h2 className="text-5xl md:text-6xl font-black leading-tight">
            Step Into The
            <span className="block bg-gradient-to-r from-cyan-300 to-fuchsia-500 bg-clip-text text-transparent">
              Next Digital Universe
            </span>
          </h2>

          <p className="mt-8 text-white/60 text-lg max-w-2xl mx-auto">
            Join millions of gamers and creators in the most futuristic digital marketplace ever designed.
          </p>

          <button className="mt-10 px-10 py-5 rounded-3xl text-xl font-black bg-gradient-to-r from-cyan-400 to-fuchsia-500 hover:scale-105 transition-all duration-300 shadow-[0_0_70px_rgba(217,70,239,0.5)]">
            ENTER NEUROX
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 text-center text-white/40 backdrop-blur-xl bg-black/20">
        © 2026 NEUROX — Cyberpunk Marketplace Experience
      </footer>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        html {
          scroll-behavior: smooth;
        }

        * {
          cursor: none;
        }

        body::before {
          content: '';
          position: fixed;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: radial-gradient(circle, #22d3ee, #d946ef);
          mix-blend-mode: screen;
          pointer-events: none;
          z-index: 9999;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%,100% { transform: scale(1); }
          50% { transform: scale(1.3); }
        }
      `}</style>
    </div>
  )
}
