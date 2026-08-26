import React from 'react';
import { useDispatch } from '../context/DispatchContext';
import { MetricCard } from '../components/common/MetricCard';
import { MapView } from '../components/dashboard/MapView';
import { LiveRequests } from '../components/dashboard/LiveRequests';
import { SimControls } from '../components/dashboard/SimControls';
import { DecisionDrawer } from '../components/dashboard/DecisionDrawer';

export const DashboardPage: React.FC = () => {
  const { requests, ambulances, hospitals } = useDispatch();

  // Dynamic KPI Metrics Derived from Context State
  const activeEmergenciesCount = requests.filter((r) => r.status !== 'COMPLETED').length;
  const availableAmbulancesCount = ambulances.filter((a) => a.status === 'AVAILABLE').length;
  const availableDoctorsCount = hospitals
    .flatMap((h) => h.specialists)
    .filter((s) => s.availabilityStatus === 'Available').length;
  const totalAvailableBeds = hospitals.reduce((acc, h) => acc + h.availableBeds, 0);

  return (
    <>
      {/* Top Metric Cards Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-sm shrink-0">
        <MetricCard
          label="Active Emergencies"
          value={activeEmergenciesCount}
          changeText="+3"
          changeIcon="trending_up"
          changeColorClass="text-error"
          icon="emergency"
          iconFill
          iconColorClass="text-error"
          bottomBarColorClass="bg-error"
        />
        <MetricCard
          label="Available Ambulances"
          value={availableAmbulancesCount}
          changeText="-2"
          changeIcon="trending_down"
          changeColorClass="text-on-surface-variant"
          icon="ambulance"
          iconColorClass="text-secondary"
        />
        <MetricCard
          label="Available Doctors"
          value={availableDoctorsCount}
          changeIcon="horizontal_rule"
          changeColorClass="text-outline"
          icon="stethoscope"
          iconColorClass="text-primary"
        />
        <MetricCard
          label="Hospital Beds"
          value={totalAvailableBeds}
          changeIcon="trending_down"
          changeColorClass="text-on-surface-variant"
          icon="bed"
          iconColorClass="text-primary"
        />
        <MetricCard
          label="Medicine Stock"
          value="High"
          progressValue={85}
          icon="medication"
          iconColorClass="text-secondary"
        />
        <MetricCard
          label="Avg Response Time"
          value="18m"
          icon="timer"
          iconColorClass="text-primary"
        />
      </div>

      {/* Main Map + Requests Split Section */}
      <div className="flex flex-col lg:flex-row flex-1 gap-md min-h-0">
        <MapView />
        <LiveRequests />
      </div>

      {/* Simulation Playback Toolbar */}
      <SimControls />

      {/* Routing Decision Drawer Overlay */}
      <DecisionDrawer />
    </>
  );
};
