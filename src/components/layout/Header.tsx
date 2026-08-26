import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-surface dark:bg-surface-container-lowest top-0 sticky z-40 shrink-0">
      <div className="flex justify-between items-center h-16 px-md w-full border-b border-outline-variant dark:border-outline">
        <div className="flex items-center gap-4">
          <span className="font-headline-sm text-headline-sm font-black text-on-surface dark:text-on-surface-variant">
            LifeLink Operations
          </span>
          <div className="relative ml-8">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">
              search
            </span>
            <input
              className="pl-10 pr-4 py-2 bg-surface-container-low border border-outline-variant rounded-full font-body-sm text-body-sm w-64 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all"
              placeholder="Search resources, units..."
              type="text"
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="p-2 rounded-full text-on-surface-variant dark:text-on-tertiary-container hover:bg-surface-container-low dark:hover:bg-surface-dim transition-colors cursor-pointer active:opacity-80"
            title="Notifications"
          >
            <span className="material-symbols-outlined">notifications</span>
          </button>
          <button
            type="button"
            className="p-2 rounded-full text-on-surface-variant dark:text-on-tertiary-container hover:bg-surface-container-low dark:hover:bg-surface-dim transition-colors cursor-pointer active:opacity-80"
            title="System Warnings"
          >
            <span className="material-symbols-outlined">warning</span>
          </button>
          <div className="w-px h-6 bg-outline-variant mx-2"></div>
          <button
            type="button"
            className="flex items-center gap-2 p-1 rounded-full text-on-surface-variant dark:text-on-tertiary-container hover:bg-surface-container-low dark:hover:bg-surface-dim transition-colors cursor-pointer active:opacity-80 pr-3"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>
              account_circle
            </span>
            <span className="font-label-md text-label-md text-primary">
              Cmdr. Vance
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
