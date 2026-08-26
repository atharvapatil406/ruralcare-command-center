import React from 'react';
import { useDispatch } from '../../context/DispatchContext';

export const SimControls: React.FC = () => {
  const {
    isPlaying,
    togglePlayPause,
    simulationSpeed,
    setSpeed,
    formattedSimTime,
    resetSimulation,
  } = useDispatch();

  return (
    <div className="bg-surface border border-outline-variant rounded-lg p-2 flex items-center justify-between shadow-sm shrink-0 mt-auto">
      <div className="flex items-center gap-4 px-4">
        <span className="font-label-md text-on-surface-variant uppercase tracking-wider font-bold">
          Simulation Engine
        </span>
        <div className="flex items-center gap-1 bg-surface-container-low p-1 rounded border border-outline-variant">
          <button
            type="button"
            onClick={togglePlayPause}
            className={`p-1.5 rounded transition-colors cursor-pointer ${
              isPlaying
                ? 'bg-primary-container text-on-primary-container font-bold'
                : 'hover:bg-surface-container text-on-surface-variant hover:text-on-surface'
            }`}
            title={isPlaying ? 'Pause Simulation' : 'Start Simulation'}
          >
            <span
              className="material-symbols-outlined text-sm"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              {isPlaying ? 'pause' : 'play_arrow'}
            </span>
          </button>
          <button
            type="button"
            onClick={resetSimulation}
            className="p-1.5 rounded hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
            title="Reset Simulation to Initial Deterministic State"
          >
            <span className="material-symbols-outlined text-sm">replay</span>
          </button>
        </div>

        <div className="w-px h-4 bg-outline-variant"></div>

        <div className="flex items-center gap-1.5 text-xs font-mono-md">
          <span className="text-on-surface-variant font-medium">Clock:</span>
          <span className="text-on-surface font-bold bg-surface-container px-2 py-0.5 rounded border border-outline-variant/40">
            {formattedSimTime}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 px-2">
        <span className="font-label-md text-[10px] text-on-surface-variant uppercase font-bold">
          Speed
        </span>
        <div className="flex rounded border border-outline-variant overflow-hidden">
          {(['1x', '2x', '5x'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSpeed(s)}
              className={`px-2.5 py-1 font-mono-md text-xs border-r last:border-r-0 border-outline-variant transition-colors cursor-pointer ${
                simulationSpeed === s
                  ? 'bg-surface-container-high text-on-surface font-bold'
                  : 'bg-surface hover:bg-surface-container-low text-on-surface-variant'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
