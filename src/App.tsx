import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DispatchProvider } from './context/DispatchContext';
import { AppLayout } from './components/layout/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { AmbulancesPage } from './pages/AmbulancesPage';
import { HospitalsPage } from './pages/HospitalsPage';
import { InventoryPage } from './pages/InventoryPage';

export const App: React.FC = () => {
  return (
    <DispatchProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="ambulances" element={<AmbulancesPage />} />
            <Route path="hospitals" element={<HospitalsPage />} />
            <Route path="inventory" element={<InventoryPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DispatchProvider>
  );
};

export default App;
