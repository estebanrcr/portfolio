import React, { useEffect, useMemo, useState } from "react";
import projects from "../../data/projects";
import ProjectCard from "../Work/ProjectCard";
import Footer from "../Footer/Footer";
import "../Work/Work.css";
import "./Works.css";

export default function Works() {
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((project) => project.category)));
    if (!unique.includes("AI")) unique.push("AI");
    return ["All", ...unique];
  }, []);

  // Split the tag chips into two balanced rows
  const rowSize = Math.ceil(categories.length / 2);
  const filterRows = [categories.slice(0, rowSize), categories.slice(rowSize)];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <>
      <section className="works-page section">
        <div className="works-header">
          <p className="works-eyebrow">Archive</p>
          <h1>All Works</h1>
          <p className="works-intro">
            A broader selection of sound design, music and audio post-production projects.
          </p>
        </div>

        <div className="works-filters" aria-label="Project filters">
          {filterRows.map((row, rowIndex) => (
            <div className="works-filters-row" key={rowIndex}>
              {row.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`works-filter ${activeCategory === category ? "active" : ""}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          ))}
        </div>

        <p className="works-count">
          {filteredProjects.length} {filteredProjects.length === 1 ? "project" : "projects"}
        </p>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}
