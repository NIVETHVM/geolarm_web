import React from 'react';
import { useAlarms } from '../context/AlarmContext';
import AlarmItem from '../components/AlarmItem';
import Navigation from '../components/Navigation';
import { Bell, MapPin } from 'lucide-react';

export default function Home() {
    const { alarms, toggleAlarm, removeAlarm, triggeredAlarm, dismissAlarm } = useAlarms();

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <header className="bg-primary pt-12 pb-6 px-6 rounded-b-3xl shadow-lg sticky top-0 z-10">
                <div className="flex justify-between items-center text-white">
                    <div>
                        <h1 className="text-2xl font-bold">Alarm</h1>
                        <p className="text-purple-200 text-sm">Location Based</p>
                    </div>
                    <div className="bg-white/20 p-2 rounded-full">
                        <Bell size={24} />
                    </div>
                </div>
            </header>

            {/* Alarm List */}
            <main className="px-5 -mt-4 relative z-0 pt-8">
                {alarms.length === 0 ? (
                    <div className="text-center mt-20 text-gray-400">
                        <MapPin size={48} className="mx-auto mb-4 opacity-50" />
                        <p>No location alarms set.</p>
                        <p className="text-sm">Tap + to add one!</p>
                    </div>
                ) : (
                    alarms.map(alarm => (
                        <AlarmItem
                            key={alarm.id}
                            alarm={alarm}
                            onToggle={toggleAlarm}
                            onDelete={removeAlarm}
                        />
                    ))
                )}
            </main>

            {/* Navigation */}
            <Navigation />

            {/* Triggered Alarm Modal Overlay */}
            {triggeredAlarm && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 animate-in fade-in zoom-in duration-300">
                    <div className="bg-white rounded-2xl p-8 w-11/12 max-w-sm text-center shadow-2xl">
                        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                            <Bell size={40} className="text-red-500" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Arrived!</h2>
                        <p className="text-gray-600 mb-6">You have entered the radius of <span className="font-semibold text-primary">{triggeredAlarm.name}</span></p>
                        <button
                            onClick={dismissAlarm}
                            className="w-full py-3 bg-primary text-white text-lg font-semibold rounded-xl active:scale-95 transition-transform"
                        >
                            Stop Alarm
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
