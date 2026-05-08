import {
  Brain,
  BookOpen,
  Code,
  Dumbbell,
  Trophy,
  Lightbulb,
  Target,
  Rocket,
} from "lucide-react";

const blocks = [
  {
    title: "MindSpace",
    icon: <Brain size={35} />,
    desc: "Self-talk, focus, emotions & motivation",
  },

  {
    title: "Studies",
    icon: <BookOpen size={35} />,
    desc: "Notes, explanations, assignments & learning",
  },

  {
    title: "Coding Lab",
    icon: <Code size={35} />,
    desc: "Programming, debugging & web development",
  },

  {
    title: "Gym",
    icon: <Dumbbell size={35} />,
    desc: "Workouts, fitness & nutrition plans",
  },

  {
    title: "Sports Arena",
    icon: <Trophy size={35} />,
    desc: "Sports analysis, training & performance",
  },

  {
    title: "Ideas Lab",
    icon: <Lightbulb size={35} />,
    desc: "Brainstorming, startup ideas & innovation",
  },

  {
    title: "Deep Work",
    icon: <Target size={35} />,
    desc: "Productivity & focus management",
  },

  {
    title: "Career AI",
    icon: <Rocket size={35} />,
    desc: "Resume, internships & interview prep",
  },
];

export default function Blocks() {
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-6 pb-28">

      <h2 className="text-5xl font-bold text-center mb-20">
        AI Spaces
      </h2>

      <div className="grid md:grid-cols-4 gap-8">

        {blocks.map((block, index) => (
          <div
            key={index}
            className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl hover:border-cyan-400 transition-all duration-300 hover:-translate-y-2 cursor-pointer"
          >

            <div className="w-16 h-16 rounded-2xl bg-cyan-400/10 flex items-center justify-center text-cyan-400 mb-6">
              {block.icon}
            </div>

            <h3 className="text-2xl font-bold mb-4">
              {block.title}
            </h3>

            <p className="text-slate-400 leading-relaxed">
              {block.desc}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}