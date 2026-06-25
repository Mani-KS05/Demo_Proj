import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>WeatherApp</h4>
          <p>Your trusted weather forecast source</p>
        </div>
        <div className="footer-section">
          <h5>Links</h5>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms of Service</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h5>Follow Us</h5>
          <div className="social-links">
            <a href="#twitter">🐦</a>
            <a href="#facebook">📘</a>
            <a href="#instagram">📷</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 WeatherApp. All rights reserved. | Data powered by OpenWeather</p>
      </div>
    </footer>
  );
}

export default Footer;