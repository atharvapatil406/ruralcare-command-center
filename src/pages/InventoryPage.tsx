import React from 'react';

export const InventoryPage: React.FC = () => {
  return (
    <div className="space-y-md">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Medicine Inventory</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">
            Real-time stock levels across regional network
          </p>
        </div>
        <div className="flex gap-4">
          <button className="px-4 py-2 border border-outline rounded-lg font-label-md text-label-md flex items-center gap-2 hover:bg-surface-container-low transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-sm">filter_list</span> Filter
          </button>
          <button className="px-4 py-2 bg-secondary text-on-secondary rounded-lg font-label-md text-label-md flex items-center gap-2 hover:bg-secondary-container hover:text-on-secondary-container transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-sm">download</span> Export Report
          </button>
        </div>
      </div>

      {/* KPI Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        <div className="lg:col-span-4 bg-surface p-6 rounded-xl border border-surface-variant shadow-sm relative overflow-hidden">
          <p className="font-label-md text-label-md text-on-surface-variant uppercase mb-2">Network Availability</p>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="font-display-lg text-display-lg text-on-surface">78.4%</span>
            <span className="font-body-sm text-body-sm text-secondary flex items-center">
              <span className="material-symbols-outlined text-sm">arrow_upward</span> 2.1%
            </span>
          </div>
          <div className="mt-6">
            <div className="flex justify-between font-label-md text-label-md text-on-surface-variant mb-2">
              <span>Critical Items Status</span>
              <span>30/45 Secure</span>
            </div>
            <div className="w-full bg-surface-container-high rounded-full h-2">
              <div className="bg-secondary h-2 rounded-full" style={{ width: '66%' }}></div>
            </div>
          </div>
        </div>

        {/* High Demand Progress */}
        <div className="lg:col-span-8 bg-surface p-6 rounded-xl border border-surface-variant shadow-sm">
          <h3 className="font-headline-sm text-headline-sm mb-6 text-on-surface">High-Demand Watchlist</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between font-body-sm text-body-sm mb-1">
                <span className="font-medium text-on-surface">Epinephrine Auto-Injectors</span>
                <span className="text-on-surface-variant">89%</span>
              </div>
              <div className="w-full bg-surface-container-highest rounded-full h-1.5">
                <div className="bg-secondary h-1.5 rounded-full" style={{ width: '89%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between font-body-sm text-body-sm mb-1">
                <span className="font-medium text-on-surface">Broad-Spectrum Antibiotics</span>
                <span className="text-[#d97706]">42%</span>
              </div>
              <div className="w-full bg-surface-container-highest rounded-full h-1.5">
                <div className="bg-[#f59e0b] h-1.5 rounded-full" style={{ width: '42%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between font-body-sm text-body-sm mb-1">
                <span className="font-medium text-on-surface">O Negative Blood Units</span>
                <span className="text-error">12%</span>
              </div>
              <div className="w-full bg-surface-container-highest rounded-full h-1.5">
                <div className="bg-error h-1.5 rounded-full" style={{ width: '12%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Critical Supplies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Aspirin */}
        <div className="bg-surface border border-outline-variant p-5 rounded-xl shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-secondary-container text-on-secondary-container rounded-lg">
              <span className="material-symbols-outlined">medication</span>
            </div>
            <span className="px-2 py-1 bg-surface-container-high text-on-surface-variant font-label-md text-label-md rounded-md">
              General
            </span>
          </div>
          <h4 className="font-headline-sm text-headline-sm mb-1">Aspirin</h4>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">Pain Relief / Blood Thinner</p>
          <div className="flex items-end justify-between">
            <div>
              <p className="font-label-md text-label-md text-on-surface-variant uppercase mb-1">Stock Level</p>
              <p className="font-headline-md text-headline-md text-secondary">82%</p>
            </div>
            <span className="flex items-center text-secondary font-label-md text-label-md gap-1">
              <span className="material-symbols-outlined text-[16px]">check_circle</span> Healthy
            </span>
          </div>
        </div>

        {/* Cardiac Kit */}
        <div className="bg-surface border border-[#fcd34d] p-5 rounded-xl shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-2 h-full bg-[#f59e0b]"></div>
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-[#fef3c7] text-[#92400e] rounded-lg">
              <span className="material-symbols-outlined">monitor_heart</span>
            </div>
            <span className="px-2 py-1 bg-surface-container-high text-on-surface-variant font-label-md text-label-md rounded-md">
              Emergency
            </span>
          </div>
          <h4 className="font-headline-sm text-headline-sm mb-1">Cardiac Kit</h4>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">Code Blue Supplies</p>
          <div className="flex items-end justify-between">
            <div>
              <p className="font-label-md text-label-md text-on-surface-variant uppercase mb-1">Stock Level</p>
              <p className="font-headline-md text-headline-md text-[#d97706]">18%</p>
            </div>
            <span className="flex items-center text-[#d97706] font-label-md text-label-md gap-1">
              <span className="material-symbols-outlined text-[16px]">warning</span> Low Stock
            </span>
          </div>
        </div>

        {/* Insulin */}
        <div className="bg-error-container border border-error p-5 rounded-xl shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-error text-on-error rounded-lg">
              <span className="material-symbols-outlined">vaccines</span>
            </div>
            <span className="px-2 py-1 bg-surface-container-highest text-error font-label-md text-label-md rounded-md flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">cell_tower</span> Dispatching
            </span>
          </div>
          <h4 className="font-headline-sm text-headline-sm text-on-error-container mb-1">Insulin</h4>
          <p className="font-body-sm text-body-sm text-on-error-container opacity-80 mb-4">Cold Chain Temp Alert</p>
          <div className="flex items-end justify-between">
            <div>
              <p className="font-label-md text-label-md text-error uppercase mb-1">Stock Level</p>
              <p className="font-headline-md text-headline-md text-error">0%</p>
            </div>
            <span className="flex items-center text-error font-label-md text-label-md gap-1">
              <span className="material-symbols-outlined text-[16px]">error</span> Depleted
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
