import React from 'react';

export default function Gallery() {
  const images = [101, 102, 103, 104, 106, 107].map(
    (id) => `https://picsum.photos/id/${id}/400/300`
  );
  return (
    <div className="gallery">
      <h2>Галерея лабораторії</h2>
      <div className="gallery-grid">
        {images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`Галерея ${idx}`}
            className="gallery-img"
            loading="lazy"
          />
        ))}
      </div>
    </div>
  );
}
