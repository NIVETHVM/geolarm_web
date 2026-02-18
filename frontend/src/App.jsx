import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AddAlarm from './pages/AddAlarm';
import { LocationProvider } from './context/LocationContext';
import { AlarmProvider } from './context/AlarmContext';

function App() {
    return (
        <LocationProvider>
            <AlarmProvider>
                <div className="main-content">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/add" element={<AddAlarm />} />
                        {/* Re-use AddAlarm or map view for /map route for now, or just redirect */}
                        <Route path="/map" element={<AddAlarm />} />
                    </Routes>
                </div>
            </AlarmProvider>
        </LocationProvider>
    );
}

export default App;
