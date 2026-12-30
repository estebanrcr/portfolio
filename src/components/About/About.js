import React from "react";
import "./About.css";

function About() {
  return (
    <section id="about" className="about section">
      <div
        className="about-photo"
        style={{ backgroundImage: `url("${process.env.PUBLIC_URL}/images/trompeta.webp")` }}
      ></div>

      <div className="about-text section">
        <h2>About Me</h2>
        <p>
          I’m a sound designer, re-recording mixer, and music composer with over 15 years
          of experience in audiovisual post-production, working across film, television,
          advertising, and digital media. My work brings together sound design, mixing,
          and music composition to create immersive sonic experiences that enhance
          storytelling and give each project its own identity.
        </p>

        <p>
          Throughout my career, I’ve collaborated with production companies, agencies,
          broadcasters, and creative teams on a wide range of projects — from films and
          documentaries to commercials, animation, and digital campaigns. I approach every
          project with a strong attention to detail, a creative mindset, and a commitment
          to delivering sound that serves the story.
        </p>
      </div>
    </section>
  );
}

export default About;
