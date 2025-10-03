import React from 'react'; 
import sunny from './weather-icons/sunny.png'; 
import cloudy from './weather-icons/cloudy-day.png';
import rainy from './weather-icons/rainy-day.png'; 
import foggy from './weather-icons/foggy.png'; 


function Weather({ weather }) {
  
  const getWeatherIcon = (condition) => {
    switch (condition.toLowerCase()) {
      case 'clear':
        return sunny; 
      case 'clouds':
        return cloudy; 
      case 'rain':
      case 'drizzle':
        return rainy; 
      case 'mist':
      case 'fog':
        return foggy; 
      default:
        return sunny; 
    }
  };

  return (
    <div className="weather">
      
      <h2>{weather.name}, {weather.sys.country}</h2>
      
      <p>Temperature: {Math.round(weather.main.temp)}°C</p>
      
      <p>Condition: {weather.weather[0].main}</p>
      
      <img
        src={getWeatherIcon(weather.weather[0].main)}
        alt={weather.weather[0].main}
        className="weather-icon"
      />
    </div>
  );
}

export default Weather; 