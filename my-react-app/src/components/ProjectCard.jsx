import React from 'react';

const ProjectCard = ({ title, course, techStack, isCompleted, onSelect }) => {
  const cardStyle = {
    border: isCompleted ? '2px solid var(--border)' : '2px dashed var(--border)',
    borderLeft: '5px solid var(--border)',
    borderRadius: '14px',
    padding: '2rem 1.5rem',
    backgroundColor: 'var(--card-bg)',
    color: 'var(--card-text)',
    boxShadow: '0 6px 16px rgba(74, 55, 40, 0.16)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
  };

  let statusBadge;
  if (isCompleted) {
    statusBadge = <span className="status-done">✓ Completed</span>;
  } else {
    statusBadge = <span className="status-ongoing">⏳ Ongoing Cottage Project</span>;
  }

  return (
    <div style={cardStyle} className="project-card">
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
