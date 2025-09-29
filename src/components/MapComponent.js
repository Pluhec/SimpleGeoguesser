import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import axios from 'axios';

const ClickHandler = ({ onClick }) => {
  useMapEvents({
    click: (e) => {
      onClick(e);
    },
  });
  return null;
};

const MapComponent = ({ setLocationData }) => {
  const [randomLocation, setRandomLocation] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [distance, setDistance] = useState(null);
  const [showSolution, setShowSolution] = useState(false);
  const [locationInfo, setLocationInfo] = useState(null);

  const getRandomCoordinates = () => {
    const lat = (Math.random() * 180 - 90).toFixed(5);
    const lon = (Math.random() * 360 - 180).toFixed(5);
    return { lat, lon };
  };

  const fetchLocationData = async (lat, lon) => {
    try {
      const weatherResponse = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
      );
  
      const data = {
        lat,
        lon,
        weather: weatherResponse.data.current_weather.weathercode,
        temperature: weatherResponse.data.current_weather.temperature,
        windspeed: weatherResponse.data.current_weather.windspeed,
      };
  
      setLocationData(data);
      setRandomLocation({ lat, lon });
    } catch (error) {
      console.error("Chyba při získávání dat:", error);
    }
  };

  const fetchLocationInfo = async (lat, lon) => {
    try {
      const response = await axios.get(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
      );

      if (response.data && response.data.address) {
        const { city, state, country } = response.data.address;
        setLocationInfo(`${city || state}, ${country}`);
      } else {
        setLocationInfo("Unknown location");
      }
    } catch (error) {
      console.error("Chyba při získávání názvu místa:", error);
    }
  };

  const handleMapClick = (e) => {
    const { lat, lng } = e.latlng;
    setUserLocation({ lat, lon: lng });
    setShowSolution(false);
  };

  const handleConfirmClick = () => {
    if (randomLocation) {
      const { lat, lon } = randomLocation;
      fetchLocationInfo(lat, lon);
      setShowSolution(true);

      if (userLocation) {
        const distance = calculateDistance(
          userLocation.lat,
          userLocation.lon,
          lat,
          lon
        );
        setDistance(distance);
      }
    }
  };

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Poloměr Země v kilometrech
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  useEffect(() => {
    const { lat, lon } = getRandomCoordinates();
    fetchLocationData(lat, lon);
  }, []);

  return (
    <div>
      <MapContainer center={[0, 0]} zoom={2} style={{ height: '500px', width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        <ClickHandler onClick={handleMapClick} />
        {userLocation && (
          <Marker position={[userLocation.lat, userLocation.lon]}>
            <Popup>Tvůj tip</Popup>
          </Marker>
        )}
        {showSolution && randomLocation && (
          <Marker position={[randomLocation.lat, randomLocation.lon]}>
            <Popup>Správná odpověď: {locationInfo}</Popup>
          </Marker>
        )}
      </MapContainer>
      <button onClick={handleConfirmClick}>Confirm</button>
      {showSolution && distance && (
        <div className="info-panel">
          <h3>Výsledek:</h3>
          <p>Správná odpověď: {locationInfo}</p>
          <p>Vzdálenost mezi tvým tipem a správnou odpovědí: {distance.toFixed(2)} km</p>
        </div>
      )}
    </div>
  );
};

export default MapComponent;