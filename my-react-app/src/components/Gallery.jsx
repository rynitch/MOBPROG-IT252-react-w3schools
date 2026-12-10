import React from 'react';

const Gallery = ({ onSelectPhoto }) => {
  const photos = [
    {
      id: 1,
      src: '/img/img3.png',
      title: 'Cottage Garden Companion',
      caption: 'Cozy afternoon tea and sunny window naps 🐾',
    },
    {
      id: 2,
      src: '/img/img2.png',
      title: 'Sketchbook & Wildflowers',
      caption: 'Digital and traditional drawing projects 🌿',
    },
    {
      id: 3,
      src: '/img/img1.png',
      title: 'Purr-fect Study Corner',
      caption: 'Coding React apps with warm matcha and cat vibes 🍵',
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
