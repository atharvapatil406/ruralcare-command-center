import React from 'react';
import { useDispatch } from '../../context/DispatchContext';
import { StatusBadge } from '../common/StatusBadge';

export const DecisionDrawer: React.FC = () => {
  const {
    selectedRequest,
    selectedRequestId,
    selectRequest,
    activeDispatch,
    decisionLogs,
    runDispatch,
    hospitals,
  } = useDispatch();

  const isOpen = Boolean(selectedRequestId);
  if (!isOpen || !selectedRequest) return null;

  const dispatch = activeDispatch && activeDispatch.emergencyId === selectedRequest.id ? activeDispatch : null;

  // Hospital candidates evaluations (from dispatch object or evaluated on demand)
  const hospitalB = hospitals.find((h) => h.id === 'H_B');
  const hospitalC = hospitals.find((h) => h.id === 'H_C');

  return (
    <div className="fixed inset-y-0 right-0 w-[440px] bg-surface/95 backdrop-blur-md shadow-[-8px_0_24px_rgba(0,0,0,0.15)] border-l border-outline-variant z-50 transform translate-x-0 transition-transform duration-300 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-lowest shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-error/10 p-2 rounded-lg text-error">
            <span className="material-symbols-outlined">route</span>
          </div>
          <div>
            <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">
              Routing Decision Engine
            </h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="font-mono-md text-xs font-bold text-on-surface-variant">
                {selectedRequest.ticketNumber}
              </span>
              <StatusBadge
                label={selectedRequest.severity}
                variant={selectedRequest.severity === 'CRITICAL' ? 'critical' : 'urgent'}
              />
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => selectRequest(null)}
          className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container-low transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      {/* Main Drawer Body */}
      <div className="flex-1 overflow-y-auto p-md space-y-md custom-scrollbar">
        {/* REQUEST OVERVIEW */}
        <div className="bg-surface rounded-xl border border-outline-variant p-4 space-y-2">
          <h4 className="font-label-md text-xs text-on-surface-variant uppercase font-bold flex items-center gap-1.5">
            <span className="material-symbols-outlined text-sm text-secondary">emergency</span>
            Emergency Request Summary
          </h4>
          <div className="grid grid-cols-2 gap-2 text-xs font-body-sm pt-1">
            <div>
              <span className="text-on-surface-variant uppercase text-[10px] block">Emergency ID</span>
              <span className="font-mono-md font-bold text-on-surface text-sm">{selectedRequest.ticketNumber}</span>
            </div>
            <div>
              <span className="text-on-surface-variant uppercase text-[10px] block">Severity Level</span>
              <span className="font-bold text-error">{selectedRequest.severity}</span>
            </div>
            <div>
              <span className="text-on-surface-variant uppercase text-[10px] block">Origin Village</span>
              <span className="font-semibold text-on-surface">{selectedRequest.villageName}</span>
            </div>
            <div>
              <span className="text-on-surface-variant uppercase text-[10px] block">Required Specialty</span>
              <span className="font-semibold text-secondary">{selectedRequest.requiredSpecialty}</span>
            </div>
          </div>
        </div>

        {/* 1. CLINICAL HOSPITAL EVALUATION BREAKDOWN */}
        <div className="bg-surface rounded-xl border border-outline-variant p-4 space-y-3">
          <h4 className="font-label-md text-xs text-on-surface-variant uppercase font-bold flex items-center gap-1.5">
            <span className="material-symbols-outlined text-sm text-secondary">local_hospital</span>
            Hospital Feasibility Evaluation
          </h4>

          <div className="space-y-3">
            {/* Hospital B Evaluation */}
            <div className="bg-surface-container-low border border-error/30 rounded-lg p-3 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-error"></div>
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h5 className="font-headline-sm text-sm font-bold text-on-surface">
                    {hospitalB?.name || 'Mercy Rural Hospital (Hospital B)'}
                  </h5>
                  <span className="font-label-md text-[10px] text-on-surface-variant font-mono-md">10 km away</span>
                </div>
                <span className="bg-error/10 text-error font-label-md text-[10px] px-2 py-0.5 rounded font-bold uppercase flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">close</span> REJECTED
                </span>
              </div>
              <div className="mt-2 text-xs text-error font-medium flex items-center gap-1">
                <span className="material-symbols-outlined text-xs">cancel</span>
                Cardiology specialist unavailable (Dr. Marcus Vance Off Shift)
              </div>
            </div>

            {/* Hospital C Evaluation */}
            <div className="bg-surface-container-low border border-secondary/30 rounded-lg p-3 relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary"></div>
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h5 className="font-headline-sm text-sm font-bold text-on-surface">
                    {hospitalC?.name || 'Central General Hospital (Hospital C)'}
                  </h5>
                  <span className="font-label-md text-[10px] text-on-surface-variant font-mono-md">25 km away</span>
                </div>
                <span className="bg-secondary-container text-on-secondary-container font-label-md text-[10px] px-2 py-0.5 rounded font-bold uppercase flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">check_circle</span> ELIGIBLE
                </span>
              </div>
              <ul className="mt-2 text-xs text-on-surface space-y-1">
                <li className="flex items-center gap-1.5 text-emerald-700 font-medium">
                  <span className="material-symbols-outlined text-xs">check_circle</span>
                  Cardiologist + bed + medicine available (Dr. Elena Cruz)
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 2. DISPATCH EXECUTION RESULTS (Derived directly from DispatchDecision) */}
        {dispatch ? (
          <div className="bg-surface rounded-xl border border-secondary/40 p-4 space-y-3">
            <h4 className="font-label-md text-xs text-on-surface-variant uppercase font-bold flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm text-secondary">verified</span>
              Selected Dispatch Execution
            </h4>

            {/* Selected Facility */}
            <div className="p-3 bg-surface-container-low rounded-lg border border-outline-variant/40">
              <p className="font-label-md text-[10px] text-on-surface-variant uppercase font-bold">SELECTED FACILITY</p>
              <p className="font-headline-sm text-sm font-bold text-blue-700 mt-0.5">
                {dispatch.selectedHospitalName}
              </p>
            </div>

            {/* Allocated Ambulance */}
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="font-label-md text-[10px] text-amber-800 uppercase font-bold">ALLOCATED AMBULANCE</p>
              <div className="flex justify-between items-center mt-0.5">
                <p className="font-headline-sm text-sm font-bold text-amber-900">
                  Unit {dispatch.selectedAmbulanceCode}
                </p>
                <span className="font-mono-md text-xs font-bold text-amber-800 bg-amber-200/60 px-2 py-0.5 rounded">
                  Response ETA: {dispatch.estimatedResponseTimeMinutes} min
                </span>
              </div>
            </div>

            {/* A* Route & Telemetry Metrics */}
            <div className="p-3 bg-surface-container-low rounded-lg border border-outline-variant/40 space-y-2">
              <p className="font-label-md text-[10px] text-on-surface-variant uppercase font-bold">A* ROUTE SEQUENCE</p>
              <p className="font-mono-md text-xs text-on-surface font-bold bg-surface p-2 rounded border border-outline-variant/30">
                {dispatch.routePatientToHospital.pathNodes.map((n) => n.name).join(' → ')}
              </p>
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-outline-variant/30 text-xs font-mono-md text-center">
                <div className="bg-surface p-2 rounded border border-outline-variant/20">
                  <span className="text-on-surface-variant block text-[10px] uppercase font-semibold">Distance</span>
                  <span className="font-bold text-on-surface">{dispatch.totalDistanceKm} km</span>
                </div>
                <div className="bg-surface p-2 rounded border border-outline-variant/20">
                  <span className="text-on-surface-variant block text-[10px] uppercase font-semibold">Travel Time</span>
                  <span className="font-bold text-secondary">{dispatch.totalEstimatedTimeMinutes} min</span>
                </div>
                <div className="bg-surface p-2 rounded border border-outline-variant/20">
                  <span className="text-on-surface-variant block text-[10px] uppercase font-semibold">Nodes Explored</span>
                  <span className="font-bold text-blue-700">{dispatch.routePatientToHospital.nodesExplored}</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-surface-container p-4 rounded-xl border border-outline-variant text-center">
            <button
              type="button"
              onClick={() => runDispatch(selectedRequest.id)}
              className="w-full bg-secondary text-on-secondary py-2.5 px-4 rounded-lg font-label-md font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <span className="material-symbols-outlined text-sm">play_arrow</span>
              RUN DISPATCH ENGINE
            </button>
          </div>
        )}

        {/* 3. CHRONOLOGICAL DECISION LOGS STREAM */}
        <div className="bg-surface-container-low rounded-xl p-4 border border-outline-variant">
          <h4 className="font-label-md text-xs text-on-surface-variant uppercase mb-3 flex items-center gap-2 font-bold">
            <span className="material-symbols-outlined text-sm">history_edu</span>
            Chronological Decision Logs
          </h4>
          <div className="space-y-2.5 max-h-64 overflow-y-auto custom-scrollbar pr-1">
            {decisionLogs.map((log) => (
              <div
                key={log.id}
                className="bg-surface p-2.5 rounded border border-outline-variant/50 text-xs space-y-1"
              >
                <div className="flex justify-between items-center">
                  <span className="font-mono-md text-[10px] font-bold text-on-surface-variant">
                    {log.timestamp}
                  </span>
                  <span
                    className={`font-label-md text-[9px] px-1.5 py-0.5 rounded font-bold uppercase ${
                      log.severity === 'CRITICAL'
                        ? 'bg-error text-on-error'
                        : log.severity === 'WARNING'
                        ? 'bg-amber-100 text-amber-800 border border-amber-300'
                        : 'bg-surface-container-high text-on-surface-variant'
                    }`}
                  >
                    {log.type}
                  </span>
                </div>
                <p className="font-bold text-on-surface">{log.title}</p>
                <p className="text-on-surface-variant leading-relaxed text-[11px] font-body-sm">{log.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-outline-variant bg-surface shrink-0">
        <button
          type="button"
          onClick={() => runDispatch(selectedRequest.id)}
          className="w-full py-2.5 bg-surface border border-outline-variant rounded-lg font-label-md font-bold text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
        >
          Re-Run Dispatch Engine
        </button>
      </div>
    </div>
  );
};
