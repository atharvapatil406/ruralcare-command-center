import React, { useState } from 'react';
import { useDispatch } from '../../context/DispatchContext';
import { StatusBadge } from '../common/StatusBadge';

export const LiveRequests: React.FC = () => {
  const { prioritizedRequests, selectedRequestId, selectRequest, runDispatch, activeDispatch } = useDispatch();
  const [isProcessing, setIsProcessing] = useState<string | null>(null);
  const [pipelineStep, setPipelineStep] = useState<string>('');

  const handleRunDispatch = (reqId: string) => {
    setIsProcessing(reqId);
    setPipelineStep('Priority Queue');

    setTimeout(() => setPipelineStep('Hospital Feasibility'), 150);
    setTimeout(() => setPipelineStep('Ambulance Allocation'), 300);
    setTimeout(() => setPipelineStep('A* Route Calculation'), 450);

    setTimeout(() => {
      runDispatch(reqId);
      setIsProcessing(null);
      setPipelineStep('');
    }, 600);
  };

  return (
    <div className="w-full lg:w-[35%] flex flex-col bg-surface border border-outline-variant rounded-xl shadow-sm overflow-hidden h-full">
      {/* Panel Header */}
      <div className="p-4 border-b border-outline-variant bg-surface-container-lowest flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2">
          <h2 className="font-headline-sm text-headline-sm font-semibold text-on-surface">
            Live Emergency Requests
          </h2>
          <span className="font-mono-md text-[10px] text-on-surface-variant bg-surface-container-high px-2 py-0.5 rounded font-bold">
            Min-Heap Ordered
          </span>
        </div>
        <span className="bg-error-container text-on-error-container font-label-md px-2 py-1 rounded-full text-[10px] font-bold">
          {prioritizedRequests.filter((r) => r.status !== 'COMPLETED').length} Active
        </span>
      </div>

      {/* Requests Feed */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-3 bg-surface-container-low/30">
        {prioritizedRequests.map((req) => {
          const isSelected = selectedRequestId === req.id || selectedRequestId === req.ticketNumber;
          const isCritical = req.severity === 'CRITICAL';
          const isUrgent = req.severity === 'URGENT';
          const isCurrentlyProcessing = isProcessing === req.id;

          // Get assigned ambulance code dynamically from active dispatch or request
          const assignedAmbulanceCode =
            activeDispatch && activeDispatch.emergencyId === req.id
              ? activeDispatch.selectedAmbulanceCode
              : req.assignedAmbulanceId
              ? 'AMB-02'
              : 'Unassigned';

          return (
            <div
              key={req.id}
              onClick={() => selectRequest(req.id)}
              className={`bg-surface rounded-lg p-3 shadow-sm transition-all cursor-pointer relative overflow-hidden group border-2 ${
                isSelected
                  ? 'border-secondary ring-2 ring-secondary/50 shadow-md bg-secondary-container/10'
                  : isCritical
                  ? 'border-error/50 hover:border-error'
                  : isUrgent
                  ? 'border-outline-variant hover:border-amber-500/50'
                  : 'border-outline-variant/60 hover:border-outline'
              }`}
            >
              {/* Severity Side Bar */}
              <div
                className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                  isCritical ? 'bg-error' : isUrgent ? 'bg-amber-500' : 'bg-outline'
                }`}
              ></div>

              {/* Header Row */}
              <div className="flex justify-between items-start mb-2 pl-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono-md text-mono-md text-on-surface font-bold text-base">
                    {req.ticketNumber}
                  </span>
                  <StatusBadge
                    label={req.severity}
                    variant={isCritical ? 'critical' : isUrgent ? 'urgent' : 'default'}
                  />
                </div>
                <div
                  className={`flex items-center font-mono-md text-xs gap-1 ${
                    isCritical ? 'text-error font-bold' : 'text-on-surface-variant'
                  }`}
                >
                  <span className="material-symbols-outlined text-[14px]">timer</span>
                  {Math.floor(req.elapsedSeconds / 60)
                    .toString()
                    .padStart(2, '0')}
                  :{(req.elapsedSeconds % 60).toString().padStart(2, '0')}
                  <span className="text-[10px] text-on-surface-variant font-normal">
                    ({req.slaMinutes}m SLA)
                  </span>
                </div>
              </div>

              {/* Data Grid */}
              <div className="grid grid-cols-2 gap-y-2 mb-3 pl-2">
                <div>
                  <p className="font-label-md text-[10px] text-on-surface-variant uppercase">
                    Location
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface truncate font-semibold">
                    {req.villageName}
                  </p>
                </div>
                <div>
                  <p className="font-label-md text-[10px] text-on-surface-variant uppercase">
                    Required Specialty
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface truncate font-semibold text-secondary">
                    {req.requiredSpecialty}
                  </p>
                </div>
                <div>
                  <p className="font-label-md text-[10px] text-on-surface-variant uppercase">
                    Assigned Unit
                  </p>
                  <div className="flex items-center gap-1 text-secondary font-semibold">
                    <span className="material-symbols-outlined text-[14px]">ambulance</span>
                    <span className="font-body-sm text-body-sm">
                      {assignedAmbulanceCode}
                    </span>
                  </div>
                </div>
                <div>
                  <p className="font-label-md text-[10px] text-on-surface-variant uppercase">
                    Dispatch Status
                  </p>
                  <span
                    className={`font-body-sm text-body-sm truncate font-bold ${
                      req.status === 'DISPATCHED'
                        ? 'text-emerald-700'
                        : req.status === 'IN_TRANSIT'
                        ? 'text-blue-700'
                        : 'text-amber-700'
                    }`}
                  >
                    {req.status}
                  </span>
                </div>
              </div>

              {/* Algorithm Pipeline Processing Overlay */}
              {isCurrentlyProcessing ? (
                <div className="w-full bg-secondary-container/40 border border-secondary p-2 rounded flex items-center justify-center gap-2 text-xs font-bold text-secondary animate-pulse">
                  <span className="material-symbols-outlined text-sm animate-spin">sync</span>
                  <span>Pipeline: {pipelineStep}...</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    selectRequest(req.id);
                    handleRunDispatch(req.id);
                  }}
                  className={`w-full py-2 px-3 rounded font-label-md text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm ${
                    isSelected
                      ? 'bg-secondary text-on-secondary hover:bg-secondary/90 ring-1 ring-secondary'
                      : 'bg-surface-container hover:bg-surface-container-high text-on-surface border border-outline-variant'
                  }`}
                >
                  <span className="material-symbols-outlined text-[15px]">play_arrow</span>
                  RUN DISPATCH ENGINE
                </button>
              )}
            </div>
          );
        })}

        <div className="p-4 text-center">
          <span className="font-label-md text-on-surface-variant">End of priority queue list</span>
        </div>
      </div>
    </div>
  );
};
