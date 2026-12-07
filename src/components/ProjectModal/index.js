import { useEffect, useRef } from 'react';
import '../../assets/css/theme.css';

// Case-study pop-up for a portfolio project. Closes on Escape, overlay click,
// or the close button; keeps keyboard focus trapped inside while open.
const ProjectModal = ({ project, onClose }) => {
  const closeRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const previouslyFocused = document.activeElement;
    closeRef.current?.focus();

    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && dialogRef.current) {
        const list = Array.from(
          dialogRef.current.querySelectorAll('a[href], button:not([disabled])')
        );
        if (list.length === 0) return;
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      previouslyFocused?.focus?.();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="img-root immodal-overlay" onMouseDown={onClose}>
      <div
        className="immodal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="immodal-title"
        ref={dialogRef}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button className="immodal-close" onClick={onClose} ref={closeRef} aria-label="Close">
          ✕
        </button>
        <div className="immodal-image">
          <img src={project.image} alt={`${project.name} website screenshot`} />
        </div>
        <div className="immodal-body">
          <span className="imservice-tag">{project.kicker} · {project.year}</span>
          <h2 id="immodal-title">{project.name}</h2>
          <p>{project.description}</p>
          <a
            className="img-btn img-btn--brand"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit site ↗
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
