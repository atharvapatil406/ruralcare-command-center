import React from 'react';

export const HospitalsPage: React.FC = () => {
  return (
    <div className="space-y-md">
      {/* Header & Tabs */}
      <div className="flex items-end justify-between">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Network Facilities</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">
            Monitor hospital capacity and specialist availability in real-time.
          </p>
        </div>
        <button className="border border-outline bg-surface text-on-surface hover:bg-surface-container-low font-label-md text-label-md py-2 px-4 rounded-lg flex items-center gap-2 transition-colors cursor-pointer">
          <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>filter_list</span>
          Filter
        </button>
      </div>

      {/* Facilities Cards Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-md mt-md">
        {/* Hospital 1 */}
        <div className="bg-surface border border-outline-variant rounded-xl p-md shadow-sm hover:shadow-md transition-shadow flex flex-col">
          <div className="flex justify-between items-start mb-sm">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary border border-outline-variant shrink-0">
                <span className="material-symbols-outlined fill" style={{ fontSize: '28px' }}>domain</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface leading-tight">
                  Central General Hospital
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Level 1 Trauma Center</p>
              </div>
            </div>
            <div className="text-right">
              <div className="font-label-md text-label-md text-on-surface-variant flex items-center gap-1 justify-end">
                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>near_me</span> 4.2 mi
              </div>
              <div className="font-mono-md text-mono-md text-secondary mt-1 flex items-center gap-1 justify-end">
                <span className="w-2 h-2 rounded-full bg-secondary"></span> ETA 12m
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 my-md border-y border-outline-variant py-4">
            <div>
              <p className="font-label-md text-label-md text-on-surface-variant mb-1 uppercase tracking-wider">
                Available Beds
              </p>
              <div className="flex items-baseline gap-2">
                <span className="font-display-lg text-display-lg text-on-surface">42</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">/ 350</span>
              </div>
            </div>
            <div>
              <p className="font-label-md text-label-md text-on-surface-variant mb-1 uppercase tracking-wider">
                Emergency Capacity
              </p>
              <div className="mt-2 flex items-center gap-2">
                <div className="w-full bg-surface-container rounded-full h-2">
                  <div className="bg-secondary h-2 rounded-full" style={{ width: '65%' }}></div>
                </div>
                <span className="font-mono-md text-mono-md text-on-surface">65%</span>
              </div>
            </div>
          </div>
          <div>
            <p className="font-label-md text-label-md text-on-surface-variant mb-2">SPECIALISTS ON DUTY</p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-surface-container border border-outline-variant font-label-md text-label-md text-on-surface">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Trauma
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-surface-container border border-outline-variant font-label-md text-label-md text-on-surface">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Cardiology
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-surface-container border border-outline-variant font-label-md text-label-md text-on-surface">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Neurology
              </span>
            </div>
          </div>
        </div>

        {/* Hospital 2 */}
        <div className="bg-surface border-2 border-error-container rounded-xl p-md shadow-sm relative overflow-hidden flex flex-col">
          <div className="absolute top-0 left-0 w-full h-1 bg-error"></div>
          <div className="flex justify-between items-start mb-sm">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary border border-outline-variant shrink-0">
                <span className="material-symbols-outlined fill" style={{ fontSize: '28px' }}>domain</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface leading-tight">
                  Mercy Rural Hospital
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">General Facility</p>
              </div>
            </div>
            <div className="text-right">
              <div className="font-label-md text-label-md text-on-surface-variant flex items-center gap-1 justify-end">
                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>near_me</span> 18.5 mi
              </div>
              <div className="font-mono-md text-mono-md text-on-surface-variant mt-1 flex items-center gap-1 justify-end">
                <span className="w-2 h-2 rounded-full bg-outline"></span> ETA 35m
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 my-md border-y border-outline-variant py-4">
            <div>
              <p className="font-label-md text-label-md text-on-surface-variant mb-1 uppercase tracking-wider">
                Available Beds
              </p>
              <div className="flex items-baseline gap-2">
                <span className="font-display-lg text-display-lg text-on-surface">12</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">/ 85</span>
              </div>
            </div>
            <div>
              <p className="font-label-md text-label-md text-on-surface-variant mb-1 uppercase tracking-wider">
                Emergency Capacity
              </p>
              <div className="mt-2 flex items-center gap-2">
                <div className="w-full bg-surface-container rounded-full h-2">
                  <div className="bg-error h-2 rounded-full" style={{ width: '92%' }}></div>
                </div>
                <span className="font-mono-md text-mono-md text-error">92%</span>
              </div>
            </div>
          </div>
          <div>
            <p className="font-label-md text-label-md text-on-surface-variant mb-2">SPECIALISTS ON DUTY</p>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-surface-container border border-outline-variant font-label-md text-label-md text-on-surface">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> General Surg
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-error-container border border-error font-label-md text-label-md text-on-error-container shadow-sm">
                <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>warning</span> Cardiology - Unavailable
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
