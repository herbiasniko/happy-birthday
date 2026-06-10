import { useState } from "react";
import "./App.css";

// 📸 IMPORT YOUR ASSETS
import pic1 from "./assets/pic1.jpg";
import pic2 from "./assets/pic2.jpg";
import pic3 from "./assets/pic3.jpg";
import pic4 from "./assets/pic4.jpg";
import pic5 from "./assets/pic5.jpg";
import flower from "./assets/flower.jpg";

type Page = "home" | "letter" | "flower";

function App() {
  const [page, setPage] = useState<Page>("home");

  const photos = [pic1, pic2, pic3, pic4, pic5];

  return (
    <div className="app dark">
      {/* 🌟 PARTICLES */}
      <div className="particles">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* ================= HOME ================= */}
      {page === "home" && (
        <>
          <div className="hearts">
            <span>🖤</span>
            <span>🤍</span>
            <span>🖤</span>
            <span>🤍</span>
            <span>🖤</span>
          </div>

          <section className="hero-section">
            <h1>🖤 Happy Birthday 🖤</h1>

            <p className="quote">
              "Even in darkness, you are my favorite light."
            </p>

            {/* MAIN PHOTO */}
            <img src={photos[0]} className="hero-image" />

            <div className="action-buttons">
              <button onClick={() => setPage("letter")}>💌 Open Letter</button>

              <button onClick={() => setPage("flower")}>🌸 Open Flower</button>
            </div>

            <div className="scroll-text">↓ Scroll for Memories ↓</div>
          </section>

          {/* MEMORIES */}
          <section className="memories">
            <h2>📸 Memories</h2>

            <div className="memory-grid">
              {photos.slice(1).map((p, i) => (
                <img key={i} src={p} />
              ))}
            </div>
          </section>
        </>
      )}

      {/* ================= LETTER ================= */}
      {page === "letter" && (
        <div className="page dark-page">
          {/* BACK BUTTON (INSIDE LETTER SCREEN) */}
          <button className="back" onClick={() => setPage("home")}>
            ← Back
          </button>

          <div className="card letter-card">
            <h2>💌 Birthday Letter</h2>

            <p>
              Happy Birthday my love ❤️ I hope you enjoy your special day. More
              birthdays to come, and more candles to blow. 🎂✨
            </p>

            <p>
              I may not be a perfect partner, but I can assure you that I love
              you purely and truly.
            </p>

            <p>
              I will always be here for you, ready to support whatever you want
              in life—especially if it helps you become a better version of
              yourself.
            </p>

            <p>
              I am always just one call away, my love. Don’t hesitate to reach
              out— I will always be here for you.
            </p>

            <p>I love you so much. Happy Birthday again, my love ❤️</p>
          </div>
        </div>
      )}

      {/* ================= FLOWER ================= */}
      {page === "flower" && (
        <div className="page dark-page">
          <button className="back" onClick={() => setPage("home")}>
            ← Back
          </button>

          <div className="card flower-card">
            {/* 🌹 YOUR REAL FLOWER IMAGE */}
            <img src={flower} alt="flower gift" className="flower-image" />

            <h2>A Flower For You</h2>

            <p>Even in darkness, beauty still blooms quietly.</p>

            <p>May your life grow softly, deeply, and beautifully.</p>

            <p>Happy Birthday my love🖤</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
