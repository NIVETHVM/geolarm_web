import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MapSelector from '../components/MapSelector';
import { useAlarms } from '../context/AlarmContext';
import { useLocation } from '../context/LocationContext';
import { ArrowLeft, Clock, MapPin } from 'lucide-react';

export default function AddAlarm() {
    const navigate = useNavigate();
    const { addAlarm } = useAlarms();
    const { location } = useLocation();

    const [name, setName] = useState('');
    const [alarmType, setAlarmType] = useState('location'); // 'location' or 'time'
    const [selectedLocation, setSelectedLocation] = useState(null);
    const [time, setTime] = useState('');

    const handleSave = () => {
        if (!name) {
            alert("Please name the alarm.");
            return;
        }

        if (alarmType === 'location' && !selectedLocation) {
            alert("Please select a location.");
            return;
        }

        if (alarmType === 'time' && !time) {
            alert("Please select a time.");
            return;
        }

        const newAlarm = {
            name,
            type: alarmType,
            isActive: true, // Default to active
            id: Date.now(),
        };

        if (alarmType === 'location') {
            newAlarm.latitude = selectedLocation.lat;
            newAlarm.longitude = selectedLocation.lng;
            newAlarm.radius = selectedLocation.radius;
        } else {
            newAlarm.time = time;
        }

        addAlarm(newAlarm);
        navigate('/');
    };

    const initialPos = location ? { lat: location.latitude, lng: location.longitude } : null;

    return (
        <div className="h-screen flex flex-col bg-white">
            {/* Header */}
            <header className="bg-white p-4 flex items-center justify-between shadow-sm z-20">
                <button onClick={() => navigate(-1)} className="p-2 text-gray-600 hover:bg-gray-100 rounded-full">
                    <ArrowLeft size={24} />
                </button>
                <span className="font-semibold text-lg">New Alarm</span>
                <button
                    onClick={handleSave}
                    disabled={!name || (alarmType === 'location' ? !selectedLocation : !time)}
                    className="text-primary font-semibold disabled:text-gray-300"
                >
                    Save
                </button>
            </header>

            {/* Type Toggle */}
            <div className="flex justify-center p-4 bg-white z-10">
                <div className="bg-gray-100 p-1 rounded-xl flex">
                    <button
                        onClick={() => setAlarmType('location')}
                        className={`px-6 py-2 rounded-lg font-medium text-sm transition-all flex items-center gap-2 ${alarmType === 'location' ? 'bg-white shadow-sm text-primary' : 'text-gray-500'}`}
                    >
                        <MapPin size={16} /> Location
                    </button>
                    <button
                        onClick={() => setAlarmType('time')}
                        className={`px-6 py-2 rounded-lg font-medium text-sm transition-all flex items-center gap-2 ${alarmType === 'time' ? 'bg-white shadow-sm text-primary' : 'text-gray-500'}`}
                    >
                        <Clock size={16} /> Time
                    </button>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 relative overflow-hidden flex flex-col">
                {alarmType === 'location' ? (
                    <>
                        <div className="flex-1 relative">
                            <MapSelector onLocationSelect={setSelectedLocation} initialPosition={initialPos} />

                            {/* Name Overlay Input */}
                            <div className="absolute top-4 left-4 right-4 z-[400]">
                                <input
                                    type="text"
                                    placeholder="Alarm Name (e.g. Home, Work)"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full p-4 rounded-xl shadow-lg border-0 focus:ring-2 focus:ring-primary text-gray-800"
                                />
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="p-6 flex flex-col space-y-6 animate-in slide-in-from-right duration-300">
                        <div>
                            <label className="block text-gray-700 text-sm font-bold mb-2">Alarm Name</label>
                            <input
                                type="text"
                                placeholder="e.g. Wake Up"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent text-gray-800 text-lg"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 text-sm font-bold mb-2">Time</label>
                            <input
                                type="time"
                                value={time}
                                onChange={(e) => setTime(e.target.value)}
                                className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent text-gray-800 text-3xl text-center"
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
