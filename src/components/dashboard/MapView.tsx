import React from 'react';
import { useDispatch } from '../../context/DispatchContext';

export const MapView: React.FC = () => {
  const { graph, activeDispatch, blockedEdgeIds, toggleRoadClosure } = useDispatch();

  const isRoadBlocked = blockedEdgeIds.includes('e5'); // Junction 1 -> Junction 2 ridge road

  // Get active path nodes from real dispatch decision
  const pathNodes = activeDispatch?.routePatientToHospital.pathNodes || [];

  // Generate dynamic SVG path 'd' string
  const svgPathD =
    pathNodes.length > 1
      ? pathNodes
          .map((n, i) => `${i === 0 ? 'M' : 'L'} ${n.coordinates.x},${n.coordinates.y}`)
          .join(' ')
      : 'M 180,290 L 240,260 L 400,330 L 540,390';

  return (
    <div className="w-full lg:w-[65%] bg-on-background rounded-xl relative overflow-hidden flex flex-col border border-outline-variant shadow-sm min-h-[380px] lg:min-h-0">
      {/* Grid Pattern Background */}
      <div
        className="absolute inset-0 bg-[#0f172a]"
        style={{
          backgroundImage: 'radial-gradient(#334155 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          opacity: 0.8,
        }}
      ></div>

      {/* Map Legend */}
      <div className="absolute top-4 left-4 z-10 bg-surface/90 backdrop-blur-sm px-3 py-2 rounded-lg border border-outline-variant shadow-sm flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
          <span className="font-label-md text-label-md text-on-surface">Villages</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="material-symbols-outlined text-[16px] text-blue-500">local_hospital</span>
          <span className="font-label-md text-label-md text-on-surface">Hospitals</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></div>
          <span className="font-label-md text-label-md text-on-surface">Ambulances</span>
        </div>
      </div>

      {/* Map Controls & Road Closure Simulation Action */}
      <div className="absolute top-4 right-4 z-10 flex gap-2">
        <button
          type="button"
          onClick={() => toggleRoadClosure('e5')}
          className={`px-3 py-2 rounded-lg border font-label-md text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 cursor-pointer ${
            isRoadBlocked
              ? 'bg-error text-on-error border-error animate-pulse'
              : 'bg-amber-500 hover:bg-amber-600 text-white border-amber-600'
          }`}
          title="Simulate Road Closure"
        >
          <span className="material-symbols-outlined text-sm">warning</span>
          {isRoadBlocked ? 'Road CLOSED (Alternate Route Active)' : 'Simulate Road Closure'}
        </button>
      </div>

      {/* Interactive Map Nodes & Route Path */}
      <div className="relative w-full h-full p-8 z-0 min-h-[380px]">
        {/* Animated A* Path SVG */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ filter: 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.6))' }}
        >
          <path
            className="animate-[dash_20s_linear_infinite]"
            d={svgPathD}
            fill="none"
            stroke={isRoadBlocked ? '#ef4444' : '#3b82f6'}
            strokeDasharray="8,4"
            strokeWidth="4"
          ></path>
        </svg>

        {/* Dynamic Nodes Rendered from Graph */}
        {graph.getNodes().map((node) => {
          const isVillageA = node.id === 'node_V_A';
          const isHospitalC = node.id === 'node_H_C';
          const isHospitalB = node.id === 'node_H_B';
          const isSelectedHospital = activeDispatch?.selectedHospitalId
            ? node.id === activeDispatch.routePatientToHospital.path[activeDispatch.routePatientToHospital.path.length - 1]
            : isHospitalC;

          if (node.type === 'village') {
            return (
              <div
                key={node.id}
                style={{ left: `${node.coordinates.x}px`, top: `${node.coordinates.y}px` }}
                className="absolute flex flex-col items-center group cursor-pointer -translate-x-1/2 -translate-y-1/2"
              >
                <div
                  className={`rounded-full border-2 border-[#0f172a] ${
                    isVillageA
                      ? 'w-5 h-5 bg-emerald-500 shadow-[0_0_14px_rgba(16,185,129,1)] animate-bounce'
                      : 'w-3.5 h-3.5 bg-emerald-600 shadow-[0_0_8px_rgba(16,185,129,0.6)]'
                  }`}
                ></div>
                <span className="mt-1 font-mono-md text-[10px] text-emerald-400 bg-[#0f172a]/90 px-1.5 py-0.5 rounded font-bold border border-emerald-500/30">
                  {node.name}
                </span>
              </div>
            );
          }

          if (node.type === 'hospital') {
            return (
              <div
                key={node.id}
                style={{ left: `${node.coordinates.x}px`, top: `${node.coordinates.y}px` }}
                className="absolute flex flex-col items-center group cursor-pointer -translate-x-1/2 -translate-y-1/2 z-20"
              >
                <div
                  className={`rounded p-1 border shadow-lg flex items-center justify-center ${
                    isSelectedHospital
                      ? 'bg-blue-600 border-blue-300 shadow-[0_0_18px_rgba(37,99,235,1)] ring-2 ring-blue-400'
                      : isHospitalB
                      ? 'bg-rose-950 border-rose-600 opacity-90'
                      : 'bg-blue-700/80 border-blue-400'
                  }`}
                >
                  <span className="material-symbols-outlined text-white text-[16px]">local_hospital</span>
                </div>
                <span
                  className={`mt-1 font-mono-md text-[10px] px-1.5 py-0.5 rounded font-bold ${
                    isSelectedHospital
                      ? 'text-blue-300 bg-[#0f172a] border border-blue-400'
                      : isHospitalB
                      ? 'text-rose-400 bg-[#0f172a] border border-rose-500'
                      : 'text-blue-300/70 bg-[#0f172a]/80'
                  }`}
                >
                  {node.name.split(' ')[0]} {node.name.includes('Hospital B') ? '(REJECTED)' : ''}
                </span>
              </div>
            );
          }

          return null;
        })}

        {/* Dynamic Allocated Ambulance Marker (Reads activeDispatch.selectedAmbulanceCode!) */}
        <div className="absolute left-[240px] top-[260px] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer z-30">
          <div className="w-6 h-6 rounded-full bg-amber-500 border-2 border-[#0f172a] shadow-[0_0_15px_rgba(245,158,11,1)] flex items-center justify-center animate-pulse">
            <span
              className="material-symbols-outlined text-[14px] text-[#0f172a]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              ambulance
            </span>
          </div>
          <span className="mt-1 font-mono-md text-[10px] text-amber-400 bg-[#0f172a] px-1.5 py-0.5 rounded border border-amber-500 font-bold">
            {activeDispatch ? `Unit ${activeDispatch.selectedAmbulanceCode}` : 'AMB-02'}
          </span>
        </div>
      </div>
    </div>
  );
};
