import { useEffect, useRef } from 'react';
import '../../assets/css/theme.css';
import projectTypes from '../PortfolioTypes';

// Case-study pop-up for a portfolio project. The content comes from the
// project type's Detail component (see components/PortfolioTypes). Closes on Escape, overlay click,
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
  const Detail = projectTypes[project.type]?.Detail;
  if (!Detail) return null;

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
        <Detail project={project} titleId="immodal-title" />
      </div>
    </div>
  );
};

export default ProjectModal;
