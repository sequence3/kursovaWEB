import React, { useState, useEffect } from 'react';
import { newsData } from '../data/news';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    "https://picsum.photos/id/0/800/300", 
    "https://picsum.photos/id/1/800/300", 
    "https://picsum.photos/id/2/800/300"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="home">
      <div className="slider">
        <img key={currentSlide} src={slides[currentSlide]} alt="Слайд лабораторії" className="fade-anim" loading="lazy"/>
        <h2>Сучасне обладнання для ваших ідей</h2>
      </div>
      <h2 className="section-title">Головні новини (10 останніх)</h2>
      <div className="news-grid">
        {newsData.map(news => (
          <div key={news.id} className="news-card">
            <span className="news-date">{news.date}</span>
            <h3>{news.title}</h3>
            <p>{news.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}