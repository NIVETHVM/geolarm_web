import React from 'react';
import { Trash2, ToggleLeft, ToggleRight, MapPin, Clock } from 'lucide-react';

export default function AlarmItem({ alarm, onToggle, onDelete }) {
    return (
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-3 flex items-center justify-between">
            <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-full ${alarm.isActive ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                    {alarm.type === 'location' ? <MapPin size={20} /> : <Clock size={20} />}
                </div>
                <div>
                    <h3 className="font-semibold text-gray-800">{alarm.name || (alarm.type === 'location' ? 'Location Alarm' : 'Time Alarm')}</h3>
                    <p className="text-sm text-gray-500">
                        {alarm.type === 'location' ? `${alarm.radius}m radius` : `At ${alarm.time}`}
                    </p>
                </div>
            </div>

            <div className="flex items-center space-x-2">
                <button onClick={() => onToggle(alarm.id)} className="text-primary hover:text-secondary transition">
                    {alarm.isActive ? <ToggleRight size={32} /> : <ToggleLeft size={32} className="text-gray-300" />}
                </button>
                <button onClick={() => onDelete(alarm.id)} className="text-red-400 hover:text-red-600 p-2">
                    <Trash2 size={18} />
                </button>
            </div>
        </div>
    );
}
