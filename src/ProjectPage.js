// src/ProjectPage.js
import React, { useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import projects from "./data/projects";
import "./ProjectPage.css";

export default function ProjectPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];

  const prev = index > 0 ? projects[index - 1] : null;
  const next = index >= 0 && index < projects.length - 1 ? projects[index + 1] : null;

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  if (!project) return <p className="project-page-notfound">Project not found</p>;

  const goBackToWorks = () => {
    navigate("/"); // go to home
    setTimeout(() => {
      const el = document.getElementById("work");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  return (
    <div className="project-page">
      <h1 className="project-title">
        {project.title}{" "}
        <span className={`project-category ${project.category.toLowerCase().replace(/\s/g, "-")}`}>
          {project.category}
        </span>
      </h1>
      <div className="project-video">
        <iframe
          src={`https://www.youtube.com/embed/${project.youtubeId}`}
          title={project.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      <p className="project-description">{project.description}</p>

      <button onClick={goBackToWorks} className="back-button">
        ← Back to Works
      </button>

      {(prev || next) && (
        <nav className="project-nav" aria-label="Project navigation">
          {prev ? (
            <Link className="project-nav-link" to={`/work/${prev.id}`} title={prev.title}>
              <span className="project-nav-label">← previous</span>
              <span className="project-nav-title">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link className="project-nav-link project-nav-next" to={`/work/${next.id}`} title={next.title}>
              <span className="project-nav-label">next →</span>
              <span className="project-nav-title">{next.title}</span>
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
