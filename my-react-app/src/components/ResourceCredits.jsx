import React from 'react';

const ResourceCredits = () => {
  return (
    <footer
      style={{
        textAlign: 'center',
        padding: '1.5rem 1rem 2.5rem',
        fontSize: '0.88rem',
        opacity: 0.9,
      }}
    >
      <p>
        <strong>🐾 Resource Documentation &amp; Credits:</strong> Built with{' '}
        <a href="https://react.dev/" target="_blank" rel="noreferrer">React</a>,{' '}
        <a href="https://reactrouter.com/" target="_blank" rel="noreferrer">React Router</a>, and{' '}
        <a href="https://sass-lang.com/" target="_blank" rel="noreferrer">Sass</a>.
      </p>
      <p style={{ marginTop: '0.35rem' }}>
        Reference documentation from{' '}
        <a href="https://www.w3schools.com/react/" target="_blank" rel="noreferrer">
          W3Schools React Tutorial
        </a>{' '}
        &amp;{' '}
        <a href="https://developer.mozilla.org/" target="_blank" rel="noreferrer">
          MDN Web Docs
        </a>
        . Custom theme &amp; layout assisted with AI (Google Gemini).
      </p>
    </footer>
  );
};

export default ResourceCredits;
