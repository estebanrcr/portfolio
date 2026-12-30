import React, { useEffect, useMemo, useState } from "react";
import projects from "../../data/projects";
import ProjectCard from "../Work/ProjectCard";
import WorkLightbox from "../Work/WorkLightbox";
import Footer from "../Footer/footer";
import "../Work/Work.css";
import "./Works.css";

export default function Works({ language, currentMessages }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((project) => project.category)));
    if (!unique.includes("ai")) unique.push("ai");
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
          <p className="works-eyebrow">{currentMessages.works.eyebrow}</p>
          <h1>{currentMessages.works.title}</h1>
          <p className="works-intro">{currentMessages.works.intro}</p>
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
          {filteredProjects.length} {filteredProjects.length === 1 ? currentMessages.works.countSingular : currentMessages.works.countPlural.replace("{count}", filteredProjects.length)}
        </p>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </section>
      {activeIndex !== null && (
        <WorkLightbox
          projects={filteredProjects}
          index={activeIndex}
          onChange={setActiveIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}
      <Footer />
    </>
  );
}