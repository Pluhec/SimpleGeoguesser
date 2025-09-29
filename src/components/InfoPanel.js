// InfoPanel.jsx

import React from "react";
import {
    WiDaySunny,
    WiCloud,
    WiRain,
    WiSnow,
    WiThunderstorm,
    WiFog,
    WiDayCloudy,
    WiNightClear,
    WiNightAltCloudy,
    WiWindy,
} from "react-icons/wi";

const InfoPanel = ({ locationData }) => {
  if (!locationData) {
    return <div>Loading data...</div>;
  }

  // Funkce pro výběr ikony podle `weather code`
  const getWeatherIcon = (code) => {
    switch (true) {
      case code === 0:
        return <WiDaySunny />;
      case code === 1 || code === 2:
        return <WiDayCloudy />;
      case code === 3 || code === 4:
        return <WiCloud />;
      case code >= 40 && code <= 49:
        return <WiFog />;
      case code >= 50 && code <= 59:
        return <WiRain />;
      case code >= 60 && code <= 69:
        return <WiRain />;
      case code >= 70 && code <= 79:
        return <WiSnow />;
      case code >= 80 && code <= 99:
        return <WiThunderstorm />;
      case code >= 20 && code <= 29:
        return <WiWindy />;
      case code === 100:
        return <WiNightClear />;
      case code === 101 || code === 102:
        return <WiNightAltCloudy />;
      default:
        return <WiDaySunny />;
    }
  };

  return (
    <div className="info-panel">
      <h2>Location Information</h2>
      <p><strong>Latitude:</strong> {locationData.lat}</p>
      <p><strong>Longitude:</strong> {locationData.lon}</p>
      <div style={{ display: "flex", alignItems: "center" }}>
        <div style={{margin: "auto", display:"flex"}}>
          <p><strong>Weather Icon:</strong></p>
          <span style={{ fontSize: "2rem",  }}>
            {getWeatherIcon(locationData.weather)}
          </span>
        </div>
        
      </div>
      <p><strong>Temperature:</strong> {locationData.temperature} °C</p>
      <p><strong>Windspeed:</strong> {locationData.windspeed} km/h</p>
      <p><strong>Time Zone:</strong> {locationData.timeZone}</p>
      <p><strong>Current Time:</strong> {locationData.currentTime}</p>
    </div>
  );
};

export default InfoPanel;