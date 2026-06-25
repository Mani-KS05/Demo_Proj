import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function NotFound() {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1); // Go back to previous page
  };

  return (
    <div className="not-found-page">
      <div className="not-found-container">
        <div className="not-found-content">
          <div className="not-found-animation">
            <div className="cloud cloud-1">⛅</div>
            <div className="cloud cloud-2">☁️</div>
            <div className="cloud cloud-3">⛅</div>
            <div className="rain-drop">💧</div>
            <div className="rain-drop">💧</div>
            <div className="rain-drop">💧</div>
            <div className="rain-drop">💧</div>
          </div>

          <div className="not-found-text">
            <h1 className="error-code">404</h1>
            <div className="error-icon">🌧️</div>
            <h2>Oops! Page Not Found</h2>
            <p className="error-message">
              The weather page you're looking for seems to have blown away in the wind.
              <br />
              Don't worry, we'll help you find your way back!
            </p>

            <div className="error-buttons">
              <Link to="/" className="btn-home">
                <span>🏠</span> Back to Home
              </Link>
              <button onClick={handleGoBack} className="btn-back">
                <span>⬅️</span> Go Back
              </button>
            </div>

            <div className="error-suggestions">
              <p>You might want to check:</p>
              <div className="suggestion-links">
                <Link to="/" className="suggestion-link">🏠 Home Page</Link>
                <Link to="/weather" className="suggestion-link">🌤️ Weather Forecast</Link>
                <Link to="/city/Madrid" className="suggestion-link">📍 Madrid Weather</Link>
                <Link to="/city/London" className="suggestion-link">📍 London Weather</Link>
              </div>
            </div>

            <div className="weather-fact">
              <p>🌡️ Fun Fact: The coldest temperature ever recorded on Earth was -89.2°C in Antarctica!</p>
            </div>
          </div>
        </div>

        <div className="not-found-footer">
          <p>© 2024 WeatherApp | Stay Safe, Stay Informed 🌤️</p>
        </div>
      </div>
    </div>
  );
}

export default NotFound;