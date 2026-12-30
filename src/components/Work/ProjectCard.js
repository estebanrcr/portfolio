// src/components/Work/ProjectCard.js
import React from "react";
import { Link } from "react-router-dom";
import "./Work.css";

export default function ProjectCard({ project, overlay = false, onSelect }, { currentMessages }) {
  const title = (
    <h3>
      {project.title}{" "}
      <span className={`project-category ${project.category.toLowerCase().replace(/\s/g,'-')}`}>
        {project.category}
      </span>
    </h3>
  );

  const content = (
    <>
      <div className="project-thumb">
        <img
          src={process.env.PUBLIC_URL + project.thumbnail}
          alt={project.title}
        />
        {overlay && <div className="project-overlay">{title}</div>}
      </div>
      {!overlay && title}
    </>
  );

  if (onSelect) {
    return (
      <div
        className="project-item"
        role="button"
        tabIndex={0}
        onClick={onSelect}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onSelect();
          }
        }}
        aria-label={currentMessages.projectCard.playLabel.replace("{title}", project.title)}
      >
        {content}
      </div>
    );
  }

  return (
    <Link to={`/work/${project.id}`} className="project-item">
      {content}
    </Link>
  );
}