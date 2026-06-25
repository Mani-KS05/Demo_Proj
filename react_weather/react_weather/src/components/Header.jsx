import React, { useState } from 'react';

function Header({ unit, toggleUnit, currentCity }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-icon">⛅</span>
          <h1>Weather<span>App</span></h1>
        </div>

        <div className="header-controls">
          <div className="city-display">
            <span className="city-icon">📍</span>
            <span className="city-name">{currentCity}</span>
          </div>

          <div className="unit-toggle">
            <button 
              className={`unit-btn ${unit === 'celsius' ? 'active' : ''}`}
              onClick={toggleUnit}
            >
              °C
            </button>
            <button 
              className={`unit-btn ${unit === 'fahrenheit' ? 'active' : ''}`}
              onClick={toggleUnit}
            >
              °F
            </button>
          </div>

          <button 
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav className="mobile-menu">
          <ul>
            <li><a href="#today">Today</a></li>
            <li><a href="#weekly">7-Day Forecast</a></li>
            <li><a href="#details">Weather Details</a></li>
            <li><a href="#map">Map</a></li>
            <li><a href="#settings">Settings</a></li>
          </ul>
        </nav>
      )}
    </header>
  );
}

export default Header;