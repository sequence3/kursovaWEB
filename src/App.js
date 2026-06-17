import React, { useState } from 'react';
import Home from './pages/Home';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Contacts from './pages/Contacts';
import './style.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="app-container">
      <header className="header">
        <div className="logo">LabPortal 💻</div>
        <nav className="menu">
          <button
            onClick={() => setActiveTab('home')}
            className={activeTab === 'home' ? 'active' : ''}
          >
            Головна
          </button>
          <button
            onClick={() => setActiveTab('about')}
            className={activeTab === 'about' ? 'active' : ''}
          >
            Про лабораторію
          </button>
          <button
            onClick={() => setActiveTab('gallery')}
            className={activeTab === 'gallery' ? 'active' : ''}
          >
            Галерея
          </button>
          <button
            onClick={() => setActiveTab('contacts')}
            className={activeTab === 'contacts' ? 'active' : ''}
          >
            Контакти
          </button>
        </nav>
      </header>

      <main className="main-content">
        {activeTab === 'home' && <Home />}
        {activeTab === 'about' && <About />}
        {activeTab === 'gallery' && <Gallery />}
        {activeTab === 'contacts' && <Contacts />}
      </main>

      <footer className="footer">
        <p>© 2026 Навчальна лабораторія кафедри. Всі права захищено.</p>
      </footer>
    </div>
  );
}
