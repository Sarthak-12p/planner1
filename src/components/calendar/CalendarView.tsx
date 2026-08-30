import React from 'react';
import { Calendar, Clock, AlertTriangle, BookOpen, GraduationCap, FolderGit2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Badge } from '../common/Badge';

export const CalendarView: React.FC = () => {
  const { assignments, exams, projects, tasks } = useApp();

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-bg-card border border-bg-border flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-accent-blue mb-1">
            <Calendar className="w-4 h-4" />
            <span>Academic & Engineering Timeline</span>
          </div>
          <h1 className="text-xl font-mono font-bold text-gray-100">Calendar & Deadline Center</h1>
          <p className="text-xs text-gray-400 mt-1">
            Centralized view of college exams, assignment due dates, project milestones, and internship deadlines sorted by urgency.
          </p>
        </div>
      </div>

      {/* Grid: Upcoming Deadlines sorted by urgency */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Exams Section */}
        <div className="p-5 rounded-2xl bg-bg-card border border-bg-border space-y-4">
          <h3 className="text-xs font-mono font-bold uppercase text-accent-rose flex items-center gap-2">
            <GraduationCap className="w-4 h-4" /> Mid-Sem Exams ({exams.length})
          </h3>
          <div className="space-y-2">
            {exams.map(e => (
              <div key={e.id} className="p-3.5 rounded-xl bg-bg-dark border border-bg-border space-y-1">
                <div className="flex items-start justify-between">
                  <h4 className="text-xs font-mono font-bold text-gray-100">{e.subjectName}</h4>
                  <Badge variant="danger">{e.date}</Badge>
                </div>
                <p className="text-[11px] font-mono text-gray-400">{e.title} • Venue: {e.venue}</p>
                <p className="text-[10px] font-mono text-gray-500 line-clamp-1">Syllabus: {e.syllabusCovered}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Assignments Section */}
        <div className="p-5 rounded-2xl bg-bg-card border border-bg-border space-y-4">
          <h3 className="text-xs font-mono font-bold uppercase text-accent-amber flex items-center gap-2">
            <BookOpen className="w-4 h-4" /> Assignments Due ({assignments.length})
          </h3>
          <div className="space-y-2">
            {assignments.map(a => (
              <div key={a.id} className="p-3.5 rounded-xl bg-bg-dark border border-bg-border space-y-1">
                <div className="flex items-start justify-between">
                  <h4 className="text-xs font-mono font-bold text-gray-100">{a.title}</h4>
                  <Badge variant="warning">{a.dueDate}</Badge>
                </div>
                <p className="text-[11px] font-mono text-gray-400">{a.subjectName} • Weightage: {a.weightage}%</p>
              </div>
            ))}
          </div>
        </div>

        {/* Project Deadlines Section */}
        <div className="p-5 rounded-2xl bg-bg-card border border-bg-border space-y-4">
          <h3 className="text-xs font-mono font-bold uppercase text-accent-purple flex items-center gap-2">
            <FolderGit2 className="w-4 h-4" /> Project Milestones ({projects.length})
          </h3>
          <div className="space-y-2">
            {projects.map(p => (
              <div key={p.id} className="p-3.5 rounded-xl bg-bg-dark border border-bg-border space-y-1">
                <div className="flex items-start justify-between">
                  <h4 className="text-xs font-mono font-bold text-gray-100">{p.name}</h4>
                  <Badge variant="purple">Due {p.deadline}</Badge>
                </div>
                <p className="text-[11px] font-mono text-gray-400">Progress: {p.progressPercent}% • Health: {p.health}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
