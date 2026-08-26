import React from 'react';
import { NavLink } from 'react-router-dom';

interface NavItem {
  name: string;
  path: string;
  icon: string;
}

const navItems: NavItem[] = [
  { name: 'Command Center', path: '/', icon: 'dashboard' },
  { name: 'Live Requests', path: '/#requests', icon: 'emergency' },
  { name: 'Ambulances', path: '/ambulances', icon: 'ambulance' },
  { name: 'Hospitals & Doctors', path: '/hospitals', icon: 'local_hospital' },
  { name: 'Medicine Inventory', path: '/inventory', icon: 'inventory_2' },
  { name: 'Routes & Network', path: '/#network', icon: 'hub' },
  { name: 'Analytics', path: '/#analytics', icon: 'analytics' },
  { name: 'Decision Logs', path: '/#logs', icon: 'history_edu' },
  { name: 'Settings', path: '/#settings', icon: 'settings' },
];

export const Sidebar: React.FC = () => {
  return (
    <aside className="bg-surface-container dark:bg-inverse-surface h-screen w-72 flex-col fixed left-0 top-0 shadow-sm z-50 flex">
      <div className="flex flex-col h-full p-4 border-r border-outline-variant dark:border-outline">
        {/* Brand Header */}
        <div className="flex items-center gap-3 mb-8 px-4 mt-2">
          <div className="w-10 h-10 rounded-lg bg-secondary text-on-secondary flex items-center justify-center font-bold text-lg shrink-0">
            LL
          </div>
          <div>
            <h1 className="font-headline-md text-headline-md font-bold text-on-surface dark:text-inverse-on-surface leading-tight">
              LifeLink
            </h1>
            <p className="font-label-md text-label-md text-on-surface-variant">
              Clinical Command
            </p>
          </div>
        </div>

        {/* Navigation List */}
        <nav className="flex-1 space-y-1 overflow-y-auto custom-scrollbar">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 font-medium transition-all duration-200 active:scale-[0.98] ${
                  isActive
                    ? 'bg-secondary-container dark:bg-on-secondary-fixed-variant text-on-secondary-container dark:text-secondary-fixed-dim font-semibold'
                    : 'text-on-surface-variant dark:text-on-tertiary-container hover:bg-surface-container-high dark:hover:bg-on-tertiary-fixed-variant'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`material-symbols-outlined ${
                      isActive ? 'fill' : ''
                    }`}
                  >
                    {item.icon}
                  </span>
                  <span>{item.name}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom CTA Action */}
        <div className="mt-auto pt-4 border-t border-outline-variant">
          <button
            type="button"
            className="w-full bg-secondary text-on-secondary rounded-lg py-3 px-4 flex items-center justify-center gap-2 font-body-md font-semibold hover:opacity-90 transition-opacity active:scale-[0.98] cursor-pointer"
          >
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              add
            </span>
            New Dispatch
          </button>
        </div>
      </div>
    </aside>
  );
};
