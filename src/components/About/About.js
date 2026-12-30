import React from "react";
import "./About.css";

function About({ language, currentMessages }) {
  return (
    <section id="about" className="about section">
      <div
        className="about-photo"
        style={{ backgroundImage: `url("${process.env.PUBLIC_URL}/images/trompeta.webp")` }}
      ></div>

      <div className="about-text section">
        <h2>{currentMessages.about.title}</h2>
        <p>{currentMessages.about.para1}</p>

        <p>{currentMessages.about.para2}</p>
      </div>
    </section>
  );
}

export default About;