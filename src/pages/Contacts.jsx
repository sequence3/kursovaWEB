import React from 'react';

export default function Contacts() {
  return (
    <div className="contacts">
      <h2>Наші контакти</h2>
      <p>📍 Адреса: Корпус 1, аудиторія 301</p>
      <p>✉️ Email: lab.dept@university.edu.ua</p>
      <div className="map-container">
        <iframe 
          title="Google Map"
          src="https://maps.google.com/maps?q=Полтавська%20політехніка&t=&z=15&ie=UTF8&iwloc=&output=embed" 
          width="100%" 
          height="400" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy">
        </iframe>
      </div>
    </div>
  );
}