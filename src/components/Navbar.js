export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/20 border-b border-white/10">

      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-5">

        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          FlowAI
        </h1>

        <div className="hidden md:flex gap-10 text-slate-300">

          <a href="/" className="hover:text-white transition">
            Features
          </a>

          <a href="/" className="hover:text-white transition">
            AI Spaces
          </a>

          <a href="/" className="hover:text-white transition">
            About
          </a>

          <a href="/" className="hover:text-white transition">
            Roadmap
          </a>

        </div>

        <button className="border border-cyan-400 px-5 py-2 rounded-xl hover:bg-cyan-400 hover:text-black transition">
          Launch App
        </button>

      </div>

    </nav>
  );
}