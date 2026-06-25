import React from 'react';

function HourlyForecast({ hourly, unit, convertTemp }) {
  return (
    <div className="hourly-forecast">
      <h3 className="section-title">Today's Forecast</h3>
      <div className="hourly-scroll">
        {hourly.map((item, index) => (
          <div key={index} className="hourly-item">
            <p className="hourly-time">{item.time}</p>
            <div className="hourly-icon">{item.condition}</div>
            <p className="hourly-temp">{convertTemp(item.temp)}°</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HourlyForecast;