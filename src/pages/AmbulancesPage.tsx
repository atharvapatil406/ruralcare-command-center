import React from 'react';
import { StatusBadge } from '../components/common/StatusBadge';

export const AmbulancesPage: React.FC = () => {
  return (
    <div className="space-y-md">
      {/* Filters & Search Header */}
      <div className="flex justify-between items-center bg-surface p-4 rounded-xl border border-outline-variant/30">
        <div className="flex gap-2">
          <button className="px-4 py-2 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md border border-secondary/20 cursor-pointer">
            All
          </button>
          <button className="px-4 py-2 rounded-full bg-surface-container text-on-surface font-label-md text-label-md hover:bg-surface-container-high transition-colors cursor-pointer">
            Available
          </button>
          <button className="px-4 py-2 rounded-full bg-surface-container text-on-surface font-label-md text-label-md hover:bg-surface-container-high transition-colors cursor-pointer">
            Busy
          </button>
          <button className="px-4 py-2 rounded-full bg-surface-container text-on-surface font-label-md text-label-md hover:bg-surface-container-high transition-colors text-error flex items-center gap-1 cursor-pointer">
            <span className="material-symbols-outlined text-[16px]">warning</span> Critical
          </button>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
              search
            </span>
            <input
              className="pl-10 pr-4 py-2 rounded-lg border border-outline-variant bg-surface text-body-md focus:ring-1 outline-none w-64 focus:border-primary focus:ring-primary"
              placeholder="Search Unit ID..."
              type="text"
            />
          </div>
        </div>
      </div>

      {/* Fleet Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {/* Unit AMB-07: En Route Critical */}
        <div className="bg-surface rounded-xl border-2 border-error p-4 flex flex-col gap-4 shadow-sm relative overflow-hidden hover:border-primary">
          <div className="absolute top-0 left-0 w-full h-1 bg-error pulse-critical"></div>
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">
                AMB-07
              </h3>
              <StatusBadge label="En Route (Critical)" variant="critical" icon="emergency" className="mt-1" />
            </div>
            <div className="text-right">
              <div className="font-mono-md text-mono-md text-on-surface-variant">ETA: 4m</div>
              <div className="font-label-md text-[10px] text-error font-bold">1.2km away</div>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-lg p-3 space-y-2 border border-outline-variant/20">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-on-surface-variant text-[18px]">person</span>
              <span className="font-body-sm text-body-sm font-medium">Jane Doe - Cardiac Arrest</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-on-surface-variant text-[18px]">location_on</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant truncate">42 Pine St, Ruralville</span>
            </div>
          </div>
          <div className="flex justify-between items-center mt-auto pt-2 border-t border-outline-variant/20">
            <div className="flex items-center gap-1 text-on-surface-variant font-label-md">
              <span className="material-symbols-outlined text-[16px]">battery_charging_full</span>
              82%
            </div>
            <button className="text-secondary font-label-md text-label-md hover:underline cursor-pointer">
              View Map
            </button>
          </div>
        </div>

        {/* Unit AMB-01: Available */}
        <div className="bg-surface rounded-xl border border-outline-variant/50 p-4 flex flex-col gap-4 hover:border-secondary/50 transition-colors">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">
                AMB-01
              </h3>
              <StatusBadge label="Available" variant="available" icon="check_circle" className="mt-1" />
            </div>
            <div className="text-right">
              <div className="font-mono-md text-mono-md text-on-surface-variant">Station 1</div>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-lg p-3 space-y-2 border border-outline-variant/20 opacity-70">
            <div className="flex items-center gap-2 text-on-surface-variant">
              <span className="material-symbols-outlined text-[18px]">person</span>
              <span className="font-body-sm text-body-sm italic">Unassigned</span>
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant">
              <span className="material-symbols-outlined text-[18px]">local_parking</span>
              <span className="font-body-sm text-body-sm truncate">Central Depot</span>
            </div>
          </div>
          <div className="flex justify-between items-center mt-auto pt-2 border-t border-outline-variant/20">
            <div className="flex items-center gap-1 text-on-surface-variant font-label-md">
              <span className="material-symbols-outlined text-[16px]">local_gas_station</span>
              95%
            </div>
            <button className="text-secondary font-label-md text-label-md hover:underline cursor-pointer">
              Dispatch
            </button>
          </div>
        </div>

        {/* Unit AMB-12: At Hospital */}
        <div className="bg-surface rounded-xl border border-outline-variant/50 p-4 flex flex-col gap-4 hover:border-secondary/50 transition-colors">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">
                AMB-12
              </h3>
              <StatusBadge label="At Hospital" variant="at_hospital" icon="local_hospital" className="mt-1" />
            </div>
            <div className="text-right">
              <div className="font-mono-md text-mono-md text-on-surface-variant">T-Minus 15m</div>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-lg p-3 space-y-2 border border-outline-variant/20">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-on-surface-variant text-[18px]">person</span>
              <span className="font-body-sm text-body-sm font-medium">John Smith - Trauma</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-on-surface-variant text-[18px]">location_on</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant truncate">Mercy General</span>
            </div>
          </div>
          <div className="flex justify-between items-center mt-auto pt-2 border-t border-outline-variant/20">
            <div className="flex items-center gap-1 text-on-surface-variant font-label-md">
              <span className="material-symbols-outlined text-[16px]">battery_charging_full</span>
              45%
            </div>
            <button className="text-secondary font-label-md text-label-md hover:underline cursor-pointer">
              Details
            </button>
          </div>
        </div>

        {/* Unit AMB-04: Maintenance */}
        <div className="bg-surface rounded-xl border border-outline-variant/50 p-4 flex flex-col gap-4 opacity-75 grayscale-[20%]">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">
                AMB-04
              </h3>
              <StatusBadge label="Maintenance" variant="maintenance" icon="build" className="mt-1" />
            </div>
            <div className="text-right">
              <div className="font-mono-md text-mono-md text-on-surface-variant">Est. 2 days</div>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-lg p-3 space-y-2 border border-outline-variant/20">
            <div className="flex items-center gap-2 text-on-surface-variant">
              <span className="material-symbols-outlined text-[18px]">info</span>
              <span className="font-body-sm text-body-sm">Engine Diagnostics</span>
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant">
              <span className="material-symbols-outlined text-[18px]">location_on</span>
              <span className="font-body-sm text-body-sm truncate">Fleet Garage B</span>
            </div>
          </div>
          <div className="flex justify-between items-center mt-auto pt-2 border-t border-outline-variant/20">
            <div className="flex items-center gap-1 text-on-surface-variant font-label-md">
              <span className="material-symbols-outlined text-[16px]">local_gas_station</span>
              --%
            </div>
            <button className="text-outline font-label-md text-label-md cursor-not-allowed">Offline</button>
          </div>
        </div>
      </div>
    </div>
  );
};
