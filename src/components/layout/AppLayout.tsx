import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export const AppLayout: React.FC = () => {
  return (
    <div className="flex h-screen w-full bg-background text-on-surface font-body-md antialiased overflow-hidden">
      <Sidebar />
      <div className="flex-1 ml-72 flex flex-col h-screen overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto custom-scrollbar p-md flex flex-col gap-md relative bg-background">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
