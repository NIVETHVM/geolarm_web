import React from 'react';
import { NavLink } from 'react-router-dom';
import { MapPin, List, PlusCircle } from 'lucide-react';

export default function Navigation() {
    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-md z-50">
            <div className="flex justify-around items-center h-16">
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        `flex flex-col items-center p-2 ${isActive ? 'text-primary' : 'text-gray-500'}`
                    }
                >
                    <List size={24} />
                    <span className="text-xs mt-1">Alarms</span>
                </NavLink>

                <NavLink
                    to="/add"
                    className={({ isActive }) =>
                        `flex flex-col items-center p-2 -mt-8 bg-primary text-white rounded-full shadow-lg border-4 border-white ${isActive ? 'bg-secondary' : ''}`
                    }
                >
                    <PlusCircle size={32} />
                </NavLink>

                <NavLink
                    to="/map"
                    className={({ isActive }) =>
                        `flex flex-col items-center p-2 ${isActive ? 'text-primary' : 'text-gray-500'}`
                    }
                >
                    <MapPin size={24} />
                    <span className="text-xs mt-1">Map</span>
                </NavLink>
            </div>
        </nav>
    );
}
