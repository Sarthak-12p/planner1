import React from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { CommandPalette } from '../common/CommandPalette';
import { QuickCaptureModal } from '../common/QuickCaptureModal';
import { FocusModeModal } from '../common/FocusModeModal';
import { AddProblemModal } from '../common/AddProblemModal';
import { AddResourceModal } from '../common/AddResourceModal';
import { NoteEditorModal } from '../common/NoteEditorModal';
import { PlanMyDayModal } from '../common/PlanMyDayModal';
import { WeeklyReviewWizardModal } from '../common/WeeklyReviewWizardModal';

import { useApp } from '../../context/AppContext';

export const Shell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { theme } = useApp();
  return (
    <div
      data-theme={theme}
      className={`flex h-screen w-screen font-sans overflow-hidden ${
        theme === 'light'
          ? 'light bg-[#F8FAFC] text-slate-900'
          : 'dark bg-[#0A0A0A] text-gray-100'
      }`}
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Main App Container */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-6 custom-scrollbar bg-bg-dark">
          {children}
        </main>
      </div>

      {/* Global Overlays & Modals */}
      <CommandPalette />
      <QuickCaptureModal />
      <FocusModeModal />
      <AddProblemModal />
      <AddResourceModal />
      <NoteEditorModal />
      <PlanMyDayModal />
      <WeeklyReviewWizardModal />
    </div>
  );
};
