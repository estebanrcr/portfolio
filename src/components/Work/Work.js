// src/components/Work/Work.js
import React from "react";
import { Link } from "react-router-dom";
import projects from "../../data/projects";
import ProjectCard from "./ProjectCard";
import "./Work.css";

export default function Work() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <section id="work" className="work section">
      <h2>SELECTED WORKS</h2>
      <div className="projects-grid">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} overlay />
        ))}
      </div>
      <div className="work-actions">
        <Link to="/works" className="work-all-link">
          View all works
        </Link>
      </div>
    </section>
  );
}
