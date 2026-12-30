import React, { useEffect, useState } from "react";
import { scroller } from "react-scroll";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";

const SECTION_IDS = ["home", "work", "about", "services", "contact"];

function Navbar({ language, setLanguage, currentMessages }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname === "/labs") {
      setActiveSection("labs");
      return;
    }
    if (location.pathname !== "/") {
      setActiveSection("work");
      return;
    }

    const updateActive = () => {
      let current = "home";
      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= 140) {
          current = id;
        }
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 10) {
        current = "contact";
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [location.pathname]);

  const handleScrollOrNavigate = (sectionId) => {
    closeMenu();
    if (location.pathname === "/") {
      // On homepage: scroll normally
      scroller.scrollTo(sectionId, {
        duration: 600,
        smooth: true,
        offset: -70,
      });
    } else {
      // On another page: go back to homepage first
      navigate("/", { replace: false });
      // wait a tick for homepage to render
      setTimeout(() => {
        scroller.scrollTo(sectionId, {
          duration: 600,
          smooth: true,
          offset: -70,
        });
      }, 100);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-toggle" onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div
        className="navbar-lang"
        onClick={() => setLanguage(language === "en" ? "es" : "en")}
        title={language === "en" ? "Switch to English" : "Cambiar a Español"}
      >
        {language === "en" ? "EN" : "ES"}
      </div>

      <ul className={`navbar-links ${isOpen ? "active" : ""}`}>
        <li className={activeSection === "home" ? "active" : ""} onClick={() => handleScrollOrNavigate("home")}>
          <span>{currentMessages.navbar.home}</span>
        </li>
        <li className={activeSection === "work" ? "active" : ""} onClick={() => handleScrollOrNavigate("work")}>
          <span>{currentMessages.navbar.work}</span>
        </li>
        <li className={activeSection === "about" ? "active" : ""} onClick={() => handleScrollOrNavigate("about")}>
          <span>{currentMessages.navbar.about}</span>
        </li>
        <li className={activeSection === "services" ? "active" : ""} onClick={() => handleScrollOrNavigate("services")}>
          <span>{currentMessages.navbar.services}</span>
        </li>
        <li className={activeSection === "contact" ? "active" : ""} onClick={() => handleScrollOrNavigate("contact")}>
          <span>{currentMessages.navbar.contact}</span>
        </li>
        <li className={activeSection === "labs" ? "active" : ""}>
          <Link to="/labs" onClick={closeMenu}>{currentMessages.navbar.labs}</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;