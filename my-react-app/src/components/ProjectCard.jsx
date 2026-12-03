import React from 'react';

const ProjectCard = ({ title, course, techStack, isCompleted, onSelect }) => {
  // JSX If Statement (handled via variable before return)
  let statusBadge;
  if (isCompleted) {
    statusBadge = <span className="status-done">✓ Completed</span>;
  } else {
    statusBadge = <span className="status-ongoing">⏳ Ongoing APC Project</span>;
  }

  return (
    <div className={`project-card ${isCompleted ? 'completed' : 'ongoing'}`}>
      <h3>{title.toUpperCase()}</h3>
      <p className="project-meta">
        Subject: <strong>{course}</strong>
      </p>
      <p className="project-meta">Tech: {techStack.join(', ')}</p>

      <div className="project-status">{statusBadge}</div>

      <button className="view-details-btn" onClick={() => onSelect(title)}>
        VIEW DETAILS
      </button>
    </div>
  );
};

export default ProjectCard;
