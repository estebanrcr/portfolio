import React, { useState } from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Hero from "./components/Hero/Hero";
import Contact from "./components/Contact/Contact";
import Work from "./components/Work/Work";
import About from "./components/About/About";
import Navbar from "./components/Navbar/Navbar";
import Services from "./components/Services/Services";
import Footer from "./components/Footer/footer.js";
import ProjectPage from "./ProjectPage";
import Labs from "./components/Labs/Labs"; // import your Labs page
import Works from "./components/Works/Works";

function App() {
  const [language, setLanguage] = useState("en");

  const messagesEn = {
    navbar: { home: "HOME", work: "WORK", about: "ABOUT", services: "SERVICES", contact: "CONTACT", labs: "LABS" },
    hero: { name: "Esteban Rozzi", tagline: "Sound Design . Original Music", cta: "Selected Works" },
    about: {
      title: "About Me",
      para1: "I’m a sound designer, re-recording mixer, and music composer with over 15 years of experience in audiovisual post-production, working across film, television, advertising, and digital media. My work brings together sound design, mixing, and music composition to create immersive sonic experiences that enhance storytelling and give each project its own identity.",
      para2: "Throughout my career, I’ve collaborated with production companies, agencies, broadcasters, and creative teams on a wide range of projects — from films and documentaries to commercials, animation, and digital campaigns. I approach every project with a strong attention to detail, a creative mindset, and a commitment to delivering sound that serves the story.",
    },
    services: {
      sectionTitle: "SERVICES & CLIENTS",
      servicesHeader: "SERVICES",
      selectedClientsHeader: "SELECTED CLIENTS",
      servicesItems: ["Sound Design", "Mixing & Mastering", "Music Composition", "Re-recording Mixing", "Audio Post-Production"],
      collaboratorsHeader: "COLLABORATORS",
      collaboratorsPara: "I’ve had the pleasure of collaborating with directors, producers, animators, and musicians across a wide range of creative projects — always focused on delivering powerful and emotionally resonant sound.",
    },
    works: {
      eyebrow: "Archive",
      title: "All Works",
      intro: "A broader selection of sound design, music and audio post-production projects.",
      countSingular: "1 project",
      countPlural: "{count} projects",
    },
    work: { sectionTitle: "SELECTED WORKS", viewAll: "View all works" },
    contact: {
      title: "Contact",
      intro: "Feel free to reach out if you want to collaborate on a project.",
      placeholders: { name: "Your Name", email: "Your Email", message: "Your Message" },
      buttons: { send: "Send", sending: "Sending..." },
      status: { success: "Thanks! Your message has been sent.", error: "Oops! Something went wrong. Please try again.", connectionError: "Oops! Couldn't connect. Please try again." },
    },
    footer: { copyright: "{year} Esteban Rozzi. All rights reserved." },
    labs: {
      pageTitle: "Labs Page",
      intro: "This is the Labs page content.",
      gameAudio: "Game audio",
      threeSixtyAudio: "360 audio",
      playStealth: "Play Stealth Game",
      unityFmod: "Made in Unity + FMOD ",
      dragHint: "Arrastrá el video para explorar el audio en 360°.",
    },
    clients: [
      "Netflix", "Encuentro channel", "PakaPaka channel", "Talleres", "GSMA", "Dole",
      "Instant Finance", "Malevo Films", "Paye Cine", "Cordoba Government", "DeporTv Channel",
      "Local Studios", "Independent Artists", "Hü Productora", "Doble Clic",
      "Universidad Blas Pascal", "Tronera Producciones", "LaMetro", "Claro America",
      "San Luis Cine", "Canal 10 S.R.T", "Big Motoring World", "Shorta", "Arcor"
    ],
  };

  const messagesEs = {
    navbar: { home: "INICIO", work: "OBRA", about: "SOBRE MÍ", services: "SERVICIOS", contact: "CONTACTO", labs: "LABORATORIOS" },
    hero: { name: "Esteban Rozzi", tagline: "Diseño de Sonido . Música Original", cta: "Obras Seleccionadas" },
    about: {
      title: "Sobre Mí",
      para1: "Soy diseñador de sonido, mezclador re-grabador y compositor de música con más de 15 años de experiencia en posproducción audiovisual, trabajando en cine, televisión, publicidad y medios digitales. Mi trabajo combina diseño de sonido, mezcla y composición musical para crear experiencias sonoras inmersivas que mejoran la narración y le da a cada proyecto su propia identidad.",
      para2: "Durante mi carrera he colaborado con productoras, agencias, broadcasters y equipos creativos en una amplia gama de proyectos — desde películas y documentales hasta comerciales, animación y campañas digitales. Abordo cada proyecto con una gran atención al detalle, una mentalidad creativa y un compromiso de entregar sonido que sirva a la historia.",
    },
    services: {
      sectionTitle: "SERVICIOS & CLIENTES",
      servicesHeader: "SERVICIOS",
      selectedClientsHeader: "CLIENTES SELECCIONADOS",
      servicesItems: ["Diseño de Sonido", "Mezclas y Masterización", "Composición Musical", "Mezcla Re-grabado", "Post-producción de Audio"],
      collaboratorsHeader: "COLABORADORES",
      collaboratorsPara: "He tenido el placer de colaborar condirectores, productores, animadores y músicos en una amplia gama de proyectos creativos — siempre enfocado en entregar un sonido poderoso y resonante emocionalmente.",
    },
    works: {
      eyebrow: "Archivo",
      title: "Todas las Obras",
      intro: "Una selección más amplia de diseño de sonido, música y proyectos de post-producción de audio.",
      countSingular: "1 proyecto",
      countPlural: "{count} proyectos",
    },
    work: { sectionTitle: "OBRAS SELECCIONADAS", viewAll: "Ver todas las obras" },
    contact: {
      title: "Contacto",
      intro: "No dudes en contactar si quieres colaborar en un proyecto.",
      placeholders: { name: "Tu Nombre", email: "Tu Email", message: "Tu Mensaje" },
      buttons: { send: "Enviar", sending: "Enviando..." },
      status: { success: "¡Gracias! Tu mensaje ha sido enviado.", error: "¡Oops! Algo salió mal. Por favor intentá de nuevo.", connectionError: "¡Oops! No se pudo conectar. Por favor intentá de nuevo." },
    },
    footer: { copyright: "{year} Esteban Rozzi. Todos los derechos reservados." },
    labs: {
      pageTitle: "Laboratorios",
      intro: "Este es el contenido de la página de laboratorios.",
      gameAudio: "Audio de juego",
      threeSixtyAudio: "Audio 360",
      playStealth: "Juego Sigiloso",
      unityFmod: "Hecho en Unity + FMOD ",
      dragHint: "Arrastra el video para explorar el audio en 360°.",
    },
    clients: [
      "Netflix", "Encuentro channel", "PakaPaka channel", "Talleres", "GSMA", "Dole",
      "Instant Finance", "Malevo Films", "Paye Cine", "Gobierno de Córdoba", "Canal DeporTv",
      "Estudios Locales", "Artistas Independientes", "Productora Hü", "Doble Clic",
      "Universidad Blas Pascal", "Productora Tronera", "LaMetro", "Claro América",
      "Cine San Luis", "Canal 10 S.R.T", "Big Motoring World", "Shorta", "Arcor"
    ],
  };

  const currentMessages = language === "es" ? messagesEs : messagesEn;

  return (
    <Router>
      <Navbar language={language} setLanguage={setLanguage} currentMessages={currentMessages} />
      <Routes>
        <Route path="/" element={
          <>
            <Hero language={language} currentMessages={currentMessages} />
            <Work language={language} currentMessages={currentMessages} />
            <About language={language} currentMessages={currentMessages} />
            <hr className="section-separator" />
            <Services language={language} currentMessages={currentMessages} />
            <hr className="section-separator" />
            <Contact language={language} currentMessages={currentMessages} />
            <Footer />
          </>
        } />
        <Route path="/work/:id" element={<><ProjectPage /><Footer /></>} />
        <Route path="/works" element={<Works />} />
        <Route path="/labs" element={<><Labs /><Footer /></>} /> {/* new Labs route */}
      </Routes>
    </Router>
  );
}

export default App;