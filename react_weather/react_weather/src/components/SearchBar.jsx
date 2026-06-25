import React, { useState } from 'react';

const popularCities = ['Madrid', 'London', 'New York', 'Tokyo', 'Paris', 'Dubai', 'Singapore'];

function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState([]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim());
      setSearchTerm('');
      setSuggestions([]);
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    if (value.length > 0) {
      const filtered = popularCities.filter(city => 
        city.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  };

  const handleSuggestionClick = (city) => {
    onSearch(city);
    setSearchTerm('');
    setSuggestions([]);
  };

  const handlePopularCityClick = (city) => {
    onSearch(city);
  };

  return (
    <div className="search-section">
      <div className="search-container">
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-input-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search for cities..."
              value={searchTerm}
              onChange={handleInputChange}
              className="search-input"
            />
            <button type="submit" className="search-btn">Search</button>
          </div>
          
          {suggestions.length > 0 && (
            <div className="suggestions-dropdown">
              {suggestions.map((city, index) => (
                <div 
                  key={index}
                  className="suggestion-item"
                  onClick={() => handleSuggestionClick(city)}
                >
                  📍 {city}
                </div>
              ))}
            </div>
          )}
        </form>

        <div className="popular-cities">
          <span className="popular-label">Popular:</span>
          {popularCities.map((city, index) => (
            <button
              key={index}
              className="popular-city-btn"
              onClick={() => handlePopularCityClick(city)}
            >
              {city}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SearchBar;