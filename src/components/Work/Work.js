// src/components/Work/Work.js
import React, { useState } from "react";
import { Link } from "react-router-dom";
import projects from "../../data/projects";
import ProjectCard from "./ProjectCard";
import WorkLightbox from "./WorkLightbox";
import "./Work.css";

export default function Work() {
  const featuredProjects = projects.filter((project) => project.featured);
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="work" className="work section">
      <h2>SELECTED WORKS</h2>
      <div className="projects-grid">
        {featuredProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            overlay
            onSelect={() => setActiveIndex(index)}
          />
        ))}
      </div>
      <div className="work-actions">
        <Link to="/works" className="work-all-link">
          View all works
        </Link>
      </div>
      {activeIndex !== null && (
        <WorkLightbox
          projects={featuredProjects}
          index={activeIndex}
          onChange={setActiveIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}
    </section>
  );
}
