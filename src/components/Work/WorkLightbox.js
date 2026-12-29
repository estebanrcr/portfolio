import React, { useEffect, useRef } from "react";
import "./WorkLightbox.css";

export default function WorkLightbox({ projects, index, onClose, onChange }) {
  const dialogRef = useRef(null);
  const project = projects[index];

  const goPrev = () => onChange((index - 1 + projects.length) % projects.length);
  const goNext = () => onChange((index + 1) % projects.length);

  const toggleFullscreen = () => {
    const el = dialogRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      if (el.requestFullscreen) el.requestFullscreen();
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowLeft") onChange((index - 1 + projects.length) % projects.length);
      else if (event.key === "ArrowRight") onChange((index + 1) % projects.length);
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [index, projects.length, onClose, onChange]);

  return (
    <div className="lightbox-backdrop" onClick={onClose}>
      <div
        className="lightbox-dialog"
        ref={dialogRef}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
      >
        <div className="lightbox-toolbar">
          <div className="lightbox-heading">
            <span className="lightbox-title">{project.title}</span>
            <span className={`project-category ${project.category.toLowerCase().replace(/\s/g, "-")}`}>
              {project.category}
            </span>
          </div>
          <div className="lightbox-actions">
            <button
              type="button"
              className="lightbox-btn"
              onClick={toggleFullscreen}
              aria-label="Fullscreen"
              title="Fullscreen"
            >
              ⛶
            </button>
            <button
              type="button"
              className="lightbox-btn"
              onClick={onClose}
              aria-label="Close"
              title="Close"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="lightbox-stage">
          <button
            type="button"
            className="lightbox-arrow lightbox-prev"
            onClick={goPrev}
            aria-label="Previous video"
            title="Previous video"
          >
            ‹
          </button>
          <div className="lightbox-video">
            <iframe
              key={project.youtubeId}
              src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&rel=0`}
              title={project.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>
          <button
            type="button"
            className="lightbox-arrow lightbox-next"
            onClick={goNext}
            aria-label="Next video"
            title="Next video"
          >
            ›
          </button>
        </div>

        <div className="lightbox-counter">
          {index + 1} / {projects.length}
        </div>
      </div>
    </div>
  );
}
