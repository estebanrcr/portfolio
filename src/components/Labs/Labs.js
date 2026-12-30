import React from "react";
import "./Labs.css";

function Labs({ currentMessages }) {
  return (
    <section id="Labs" className="Labs section">
    <div style={{ textAlign: "center", padding: "2rem 0" }}>
      <h1>{currentMessages.labs.pageTitle}</h1>
      <p>{currentMessages.labs.intro}</p>

      <h2>{currentMessages.labs.gameAudio}</h2>
      <h3>{currentMessages.labs.playStealth}</h3>
      <a
        href="https://play.unity.com/es/games/0c7f6e61-a44c-46aa-a0fc-4c1e4ff62462/stealth-game"
        target="_blank"
        rel="noopener noreferrer"
        className="unity-button">
        {currentMessages.labs.playStealth}
      </a>
      <p>{currentMessages.labs.unityFmod}</p>

    
  
      <h2>{currentMessages.labs.threeSixtyAudio}</h2>

      <div className="labs-video">
        <h3>{currentMessages.labs.dragHint}</h3>
        <div className="labs-video-frame">
          <iframe
            src="https://www.youtube.com/embed/2ai_7JT-OLA?rel=0"
            title="Violencia de genero - Gobierno de cordoba"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
        <p className="labs-video-hint">{currentMessages.labs.dragHint}</p>
      </div>
    </div>
    </section>
  );
}

export default Labs;