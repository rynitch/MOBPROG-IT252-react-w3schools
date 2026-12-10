import React, { useState } from 'react';

const Gallery = ({ onSelectPhoto }) => {
  const photos = [
    {
      id: 1,
      src: '/img/img0.png',
      title: 'Cottage Garden Snapshot',
      caption: 'Cozy afternoon tea and sunny window vibes 🐾',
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

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? photos.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === photos.length - 1 ? 0 : prev + 1));
  };

  const currentPhoto = photos[currentIndex];

  return (
    <section className="projects-section">
      <div className="projects-header">
        <h1>🐾 MY PHOTO GALLERY CAROUSEL</h1>
        <p>Use the arrows or dots to browse, or click the photo to preview it.</p>
      </div>
      <hr className="projects-divider" />

      <div className="carousel-wrapper">
        <button
          type="button"
          className="carousel-btn"
          onClick={prevSlide}
          aria-label="Previous photo"
        >
          ❮
        </button>

        <div
          className="carousel-slide"
          onClick={() => onSelectPhoto && onSelectPhoto(currentPhoto.title)}
        >
          <img src={currentPhoto.src} alt={currentPhoto.title} />
          <h3>{currentPhoto.title}</h3>
          <p className="project-meta">{currentPhoto.caption}</p>
        </div>

        <button
          type="button"
          className="carousel-btn"
          onClick={nextSlide}
          aria-label="Next photo"
        >
          ❯
        </button>
      </div>

      <div className="carousel-dots">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Gallery;
