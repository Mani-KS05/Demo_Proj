import React from 'react';

function WeatherDetails({ data, unit }) {
  const details = [
    { icon: '🌡️', label: 'RealFeel', value: `${data.feelsLike}°${unit === 'celsius' ? 'C' : 'F'}` },
    { icon: '💨', label: 'Wind', value: `${data.windSpeed} km/h` },
    { icon: '🌧️', label: 'Chance of rain', value: `${data.chanceOfRain}%` },
    { icon: '☀️', label: 'UV Index', value: data.uvIndex },
    { icon: '📊', label: 'Pressure', value: `${data.pressure} hPa` },
    { icon: '👁️', label: 'Visibility', value: `${data.visibility} km` },
    { icon: '🌅', label: 'Sunrise', value: data.sunrise },
    { icon: '🌇', label: 'Sunset', value: data.sunset },
  ];

  return (
    <div className="weather-details">
      <h3 className="section-title">Air Conditions</h3>
      <div className="details-grid">
        {details.map((detail, index) => (
          <div key={index} className="detail-item">
            <span className="detail-icon">{detail.icon}</span>
            <div className="detail-info">
              <p className="detail-label">{detail.label}</p>
              <p className="detail-value">{detail.value}</p>
            </div>
          </div>
        ))}
      </div>
      <button className="see-more-btn">See more →</button>
    </div>
  );
}

export default WeatherDetails;