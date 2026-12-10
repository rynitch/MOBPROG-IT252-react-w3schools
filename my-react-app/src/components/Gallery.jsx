import React from 'react';

const Gallery = ({ onSelectPhoto }) => {
  const photos = [
    {
      id: 1,
      src: '/img/miffy1.png',
      title: 'Cottage Garden Companion',
      caption: '🐾',
    },
    {
      id: 2,
      src: '/img/miffy2.png',
      title: 'Sketchbook & Wildflowers',
      caption: '🌿',
    },
    {
      id: 3,
      src: '/img/miffy3.png',
      title: 'Purr-fect Study Corner',
      caption: '🍵',
    },
  ];

  return (
    <section className="projects-section">
      <div className="projects-header">
        <h1>🐾 COZY CAT &amp; COTTAGECORE GALLERY</h1>
        <p>Click any snapshot to preview it in the cottage frame.</p>
      </div>
      <hr className="projects-divider" />

      <div className="gallery-grid">
        {photos.map((photo) => (
          <div
            key={photo.id}
            className="gallery-card"
            onClick={() => onSelectPhoto && onSelectPhoto(photo.title)}
            style={{ cursor: 'pointer' }}
          >
            <img src={photo.src} alt={photo.title} />
            <h3>{photo.title}</h3>
            <p className="project-meta">{photo.caption}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
