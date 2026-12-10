import React from 'react';
import ReactDOM from 'react-dom';

const Modal = ({ isOpen, onClose, projectTitle }) => {
  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(38, 48, 38, 0.72)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
        padding: '1rem',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'var(--card-bg)',
          color: 'var(--card-text)',
          border: '3px dashed var(--border)',
          borderRadius: '18px',
          padding: '2rem',
          maxWidth: '460px',
          width: '100%',
          textAlign: 'center',
          boxShadow: '0 12px 30px rgba(0,0,0,0.35)',
        }}
      >
        <h3 style={{ color: 'var(--card-title)', marginBottom: '0.75rem' }}>
          🐾 {projectTitle}
        </h3>
        <p style={{ lineHeight: '1.6', marginBottom: '1.5rem' }}>
          Previewing <strong>{projectTitle}</strong> from Reyna&apos;s Cottagecore &amp; Cat React Portfolio.
        </p>
        <button className="btn-primary" onClick={onClose}>
          Close Preview
        </button>
      </div>
    </div>,
    document.body
  );
};

export default Modal;
