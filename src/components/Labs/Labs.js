import React from "react";
import "./Labs.css";

function Labs() {
  return (
    <section id="Labs" className="Labs section">
    <div style={{ textAlign: "center", padding: "2rem 0" }}>
      <h1>Labs Page</h1>
      <p>This is the Labs page content.</p>

      <h2>Game audio</h2>
      <h3>Stealth video game</h3>
      <a
        href="https://play.unity.com/es/games/0c7f6e61-a44c-46aa-a0fc-4c1e4ff62462/stealth-game"
        target="_blank"
        rel="noopener noreferrer"
        className="unity-button">
        Play Stealth Game
      </a>
      <p>Made in Unity + FMOD </p>

      
 
      <h2>360 audio</h2>

      <div className="labs-video">
        <h3>Violencia de genero - Gobierno de cordoba</h3>
        <div className="labs-video-frame">
          <iframe
            src="https://www.youtube.com/embed/2ai_7JT-OLA?rel=0"
            title="Violencia de genero - Gobierno de cordoba"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
        <p className="labs-video-hint">Arrastrá el video para explorar el audio en 360°.</p>
      </div>
    </div>
    </section>
  );
}

export default Labs;
