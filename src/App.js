import aiImage from "./Image/aiImage.avif";
import aiMind from "./Image/aiMind.jpg";
import aiStudy from "./Image/aiStudy.jpg";
import aiCode from "./Image/aiCode.jpg";
import aiGym from "./Image/aiGym.jpg";
import aiSports from "./Image/aiSports.jpg";
import aiIdea from "./Image/aiIdea.jpg";
import aiFocus from "./Image/aiFocus.jpg";
import aiCareer from "./Image/aiCareer.jpg";

import ParticlesBackground from "./ParticlesBackground";
import GradientWaves from "./GradientWaves";

import "./App.css";

function App() {
  const spaces = [
    { title: "MindSpace", desc: "Self-talk & motivation", image: aiMind },
    { title: "Studies", desc: "Notes & learning", image: aiStudy },
    { title: "Coding Lab", desc: "Programming practice", image: aiCode },
    { title: "Gym AI", desc: "Fitness planning", image: aiGym },
    { title: "Sports AI", desc: "Sports analysis", image: aiSports },
    { title: "Ideas Lab", desc: "Brainstorming", image: aiIdea },
    { title: "Deep Work", desc: "Focus mode", image: aiFocus },
    { title: "Career AI", desc: "Resume & interviews", image: aiCareer },
  ];

  return (
    <div
      style={{
        position: "relative",
        background: "#020617",
        minHeight: "100vh",
        color: "white",
        fontFamily: "Arial",
        overflow: "hidden",
      }}
    >

      {/* 🌊 GRADIENT WAVES BACKGROUND */}
      <div style={{ position: "absolute", width: "100%", height: "100%", zIndex: 0 }}>
        <GradientWaves />
      </div>

      {/* ✨ PARTICLES BACKGROUND */}
      <div style={{ position: "absolute", width: "100%", height: "100%", zIndex: 0 }}>
        <ParticlesBackground />
      </div>

      {/* 🧠 MAIN UI */}
      <div style={{ position: "relative", zIndex: 1 }}>

        {/* NAVBAR */}
        <nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px 60px",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(10px)",
          }}
        >
          <h1
            style={{
              fontSize: "32px",
              fontWeight: "bold",
              background: "linear-gradient(to right, cyan, blue)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            FlowAI
          </h1>

          <div style={{ display: "flex", gap: "30px" }}>
            <p>Features</p>
            <p>AI Spaces</p>
            <p>About</p>
          </div>

          <button
            style={{
              background: "cyan",
              color: "black",
              border: "none",
              padding: "12px 20px",
              borderRadius: "12px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Launch App
          </button>
        </nav>

        {/* HERO */}
        <div style={{ textAlign: "center", paddingTop: "100px" }}>
          <h1 style={{ fontSize: "65px", fontWeight: "bold" }}>
            One AI Platform <br />
            <span
              style={{
                background: "linear-gradient(to right, cyan, blue)",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              Multiple Intelligent Worlds
            </span>
          </h1>

          <p style={{ color: "#94A3B8", fontSize: "20px", marginTop: "20px" }}>
            Organize your life into powerful AI spaces.
          </p>

          <img
            src={aiImage}
            alt="AI"
            className="hero-img"
            style={{
              width: "320px",
              height: "320px",
              objectFit: "cover",
              borderRadius: "50%",
              display: "block",
              margin: "60px auto 0 auto",
            }}
          />
        </div>

        {/* AI SPACES */}
        <div style={{ padding: "120px 60px" }}>
          <h1 style={{ textAlign: "center", fontSize: "50px", marginBottom: "60px" }}>
            AI Spaces
          </h1>

          <div
            className="grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "25px",
            }}
          >
            {spaces.map((item, index) => (
              <div key={index} className="card">

                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "15px",
                    objectFit: "cover",
                    marginBottom: "20px",
                  }}
                />

                <h2 style={{ fontSize: "22px", marginBottom: "10px" }}>
                  {item.title}
                </h2>

                <p style={{ color: "#94A3B8" }}>{item.desc}</p>

              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;