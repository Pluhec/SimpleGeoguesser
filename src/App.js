import React, { useState } from 'react';
import MapComponent from './components/MapComponent';
import InfoPanel from './components/InfoPanel';
import './index.css';

function App() {
  const [locationData, setLocationData] = useState(null);

  return (
    <div className="App">
      <h1>GeoGuesser Game</h1>
      <MapComponent setLocationData={setLocationData} />
      {locationData && <InfoPanel locationData={locationData} />}
    </div>
  );
}

export default App;