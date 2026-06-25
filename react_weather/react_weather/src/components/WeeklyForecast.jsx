import React from 'react';

function WeeklyForecast({ weekly, unit, convertTemp }) {
  return (
    <div className="weekly-forecast">
      <h3 className="section-title">7-Day Forecast</h3>
      <div className="weekly-grid">
        {weekly.map((day, index) => (
          <div key={index} className={`weekly-item ${index === 0 ? 'today' : ''}`}>
            <div className="weekly-day-info">
              <p className="weekly-day">{day.day}</p>
              <div className="weekly-icon">{day.icon}</div>
              <p className="weekly-condition">{day.condition}</p>
            </div>
            <div className="weekly-temp">
              <span className="weekly-high">{convertTemp(day.high)}°</span>
              <span className="weekly-low">{convertTemp(day.low)}°</span>
            </div>
            <div className="weekly-bar">
              <div 
                className="weekly-bar-fill" 
                style={{ 
                  width: `${((day.high - day.low) / 20) * 100}%`,
                  background: index === 0 ? '#ff6b35' : '#4a90e2'
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeeklyForecast;