import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Shell } from './components/layout/Shell';

import { DashboardView } from './components/dashboard/DashboardView';
import { TodayPlannerView } from './components/today/TodayPlannerView';
import { CalendarView } from './components/calendar/CalendarView';
import { InboxView } from './components/inbox/InboxView';
import { DsaHubView } from './components/dsa/DsaHubView';
import { RoadmapsView } from './components/roadmaps/RoadmapsView';
import { SkillsView } from './components/skills/SkillsView';
import { ResourcesView } from './components/resources/ResourcesView';
import { NotesView } from './components/notes/NotesView';
import { ProjectsView } from './components/projects/ProjectsView';
import { GithubView } from './components/github/GithubView';
import { CollegeView } from './components/college/CollegeView';
import { CareerView } from './components/career/CareerView';
import { AnalyticsView } from './components/analytics/AnalyticsView';
import { SettingsView } from './components/settings/SettingsView';

const MainContent: React.FC = () => {
  const { activeTab } = useApp();

  switch (activeTab) {
    case 'dashboard': return <DashboardView />;
    case 'today': return <TodayPlannerView />;
    case 'calendar': return <CalendarView />;
    case 'inbox': return <InboxView />;
    case 'dsa': return <DsaHubView />;
    case 'roadmaps': return <RoadmapsView />;
    case 'skills': return <SkillsView />;
    case 'resources': return <ResourcesView />;
    case 'notes': return <NotesView />;
    case 'projects': return <ProjectsView />;
    case 'github': return <GithubView />;
    case 'college': return <CollegeView />;
    case 'career': return <CareerView />;
    case 'analytics': return <AnalyticsView />;
    case 'settings': return <SettingsView />;
    default: return <DashboardView />;
  }
};

export function App() {
  return (
    <AppProvider>
      <Shell>
        <MainContent />
      </Shell>
    </AppProvider>
  );
}

export default App;
