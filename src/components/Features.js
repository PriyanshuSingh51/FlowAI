export default function Features() {
  return (
    <section className="max-w-6xl mx-auto px-6 pb-32">

      <h2 className="text-5xl font-bold text-center mb-20">
        Why FlowAI?
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
          <h3 className="text-2xl font-bold mb-4">
            Smart AI Memory
          </h3>

          <p className="text-slate-400">
            Every AI space remembers conversations independently.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
          <h3 className="text-2xl font-bold mb-4">
            Organized Life
          </h3>

          <p className="text-slate-400">
            Keep fitness, coding, studies and goals separated.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
          <h3 className="text-2xl font-bold mb-4">
            AI Ecosystem
          </h3>

          <p className="text-slate-400">
            One platform powering every area of your life.
          </p>
        </div>

      </div>

    </section>
  );
}