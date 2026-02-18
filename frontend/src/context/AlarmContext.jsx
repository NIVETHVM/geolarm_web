import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocation } from './LocationContext';
import { getDistanceFromLatLonInMeters } from '../utils/geo';

const AlarmContext = createContext();

export function AlarmProvider({ children }) {
    const { location } = useLocation();
    const [alarms, setAlarms] = useState(() => {
        const savedAlarms = localStorage.getItem('alarms');
        return savedAlarms ? JSON.parse(savedAlarms) : [];
    });
    const [triggeredAlarm, setTriggeredAlarm] = useState(null);

    useEffect(() => {
        localStorage.setItem('alarms', JSON.stringify(alarms));
    }, [alarms]);

    useEffect(() => {
        const checkAlarms = () => {
            const now = new Date();
            const currentTime = now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });

            alarms.forEach((alarm) => {
                if (!alarm.isActive) return;

                if (alarm.type === 'location' && location) {
                    const distance = getDistanceFromLatLonInMeters(
                        location.latitude,
                        location.longitude,
                        alarm.latitude,
                        alarm.longitude
                    );

                    if (distance <= alarm.radius) {
                        triggerAlarm(alarm);
                    }
                } else if (alarm.type === 'time') {
                    if (alarm.time === currentTime && !alarm.triggeredDate) {
                        // Check if already triggered today to avoid continuous ringing in the same minute
                        // For simplicity in this demo, we'll just trigger and let dismiss handle it
                        // A more robust app would track 'lastTriggered' timestamp
                        triggerAlarm(alarm);
                    }
                }
            });
        };

        // Check every second
        const intervalId = setInterval(checkAlarms, 1000);

        return () => clearInterval(intervalId); // Cleanup on unmount
    }, [location, alarms]);

    const addAlarm = (alarm) => {
        setAlarms([...alarms, { ...alarm, id: Date.now(), isActive: true }]);
    };

    const removeAlarm = (id) => {
        setAlarms(alarms.filter((alarm) => alarm.id !== id));
    };

    const toggleAlarm = (id) => {
        setAlarms(
            alarms.map((alarm) =>
                alarm.id === id ? { ...alarm, isActive: !alarm.isActive } : alarm
            )
        );
    };

    const triggerAlarm = (alarm) => {
        if (triggeredAlarm?.id === alarm.id) return; // Already triggered
        setTriggeredAlarm(alarm);
        // You could play sound here or show modal
        console.log('ALARM TRIGGERED:', alarm.name);

        // Play sound logic could be here
        // Using a more reliable sound URL or a local asset if available would be better
        // For now, this is a placeholder. 
        // In a real app, user interaction is often required to play audio reliably.
        const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
        audio.loop = true;
        audio.play().catch(e => console.error("Audio play failed", e));

        // Save audio instance to stop it later
        window.currentAlarmAudio = audio;
    };

    const dismissAlarm = () => {
        if (triggeredAlarm) {
            // Automatically turn off the alarm to prevent loop
            toggleAlarm(triggeredAlarm.id);
        }
        if (window.currentAlarmAudio) {
            window.currentAlarmAudio.pause();
            window.currentAlarmAudio = null;
        }
        setTriggeredAlarm(null);
    };

    return (
        <AlarmContext.Provider
            value={{
                alarms,
                addAlarm,
                removeAlarm,
                toggleAlarm,
                triggeredAlarm,
                dismissAlarm,
            }}
        >
            {children}
        </AlarmContext.Provider>
    );
}

export function useAlarms() {
    return useContext(AlarmContext);
}
