import React, { useState } from 'react';
import { GraduationCap, Award, AlertTriangle, CheckCircle, Clock, BookOpen, ChevronRight, TrendingUp, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ProgressBar } from '../common/ProgressBar';
import { Badge } from '../common/Badge';
import { calculateOverallCgpa } from '../../utils/analyticsEngine';

export const CollegeView: React.FC = () => {
  const { semesters, assignments, exams, updateSubjectAttendance } = useApp();

  const [activeTabMode, setActiveTabMode] = useState<'semesters' | 'cgpa' | 'matrix' | 'timeline'>('semesters');
  const [selectedSemNumber, setSelectedSemNumber] = useState<number>(4); // Default Sem 4 (Current)

  const currentSem = semesters.find(s => s.semesterNumber === selectedSemNumber) || semesters[3];
  const { currentCgpa, requiredGpaForTarget, totalCreditsCompleted } = calculateOverallCgpa(semesters);

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-bg-card border border-bg-border flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-accent-cyan mb-1">
            <GraduationCap className="w-4 h-4" />
            <span>4-Year Academic Command Center</span>
          </div>
          <h1 className="text-xl font-mono font-bold text-gray-100">College Academics & CGPA System</h1>
          <p className="text-xs text-gray-400 mt-1">
            Connect college coursework directly to real-world software engineering competencies, monitor attendance, and track CGPA targets.
          </p>
        </div>

        <div className="flex items-center gap-4 p-3 rounded-xl bg-bg-dark border border-bg-border text-xs font-mono">
          <div>
            <span className="text-gray-400 text-[10px] uppercase block">Current CGPA</span>
            <span className="text-lg font-bold text-accent-cyan">{currentCgpa} / 10.0</span>
          </div>
          <div className="border-l border-bg-border pl-3">
            <span className="text-gray-400 text-[10px] uppercase block">Target CGPA</span>
            <span className="text-lg font-bold text-white">9.20</span>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-bg-border pb-3 text-xs font-mono">
        <button
          onClick={() => setActiveTabMode('semesters')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            activeTabMode === 'semesters'
              ? 'bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/40'
              : 'text-gray-400 hover:text-white hover:bg-bg-hover'
          }`}
        >
          8-Semester Subjects ({semesters.length} Semesters)
        </button>

        <button
          onClick={() => setActiveTabMode('cgpa')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            activeTabMode === 'cgpa'
              ? 'bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/40'
              : 'text-gray-400 hover:text-white hover:bg-bg-hover'
          }`}
        >
          CGPA Calculator & Target Dial
        </button>

        <button
          onClick={() => setActiveTabMode('matrix')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            activeTabMode === 'matrix'
              ? 'bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/40'
              : 'text-gray-400 hover:text-white hover:bg-bg-hover'
          }`}
        >
          College-to-Skill Connection Matrix
        </button>

        <button
          onClick={() => setActiveTabMode('timeline')}
          className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
            activeTabMode === 'timeline'
              ? 'bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/40'
              : 'text-gray-400 hover:text-white hover:bg-bg-hover'
          }`}
        >
          4-Year Engineering Timeline
        </button>
      </div>

      {/* TAB 1: 8 Semesters Overview & Subject Cards */}
      {activeTabMode === 'semesters' && (
        <div className="space-y-6">
          {/* Semester Selector Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {semesters.map(sem => (
              <button
                key={sem.id}
                onClick={() => setSelectedSemNumber(sem.semesterNumber)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold whitespace-nowrap transition-all border ${
                  selectedSemNumber === sem.semesterNumber
                    ? 'bg-accent-cyan text-gray-950 border-cyan-400 shadow-md'
                    : sem.isCurrent
                    ? 'bg-bg-card text-accent-cyan border-accent-cyan/40'
                    : 'bg-bg-card text-gray-400 border-bg-border hover:bg-bg-hover'
                }`}
              >
                Sem {sem.semesterNumber} {sem.isCurrent && '(Current)'} {sem.gpa > 0 && `• ${sem.gpa} GPA`}
              </button>
            ))}
          </div>

          {/* Current Semester Subjects Grid */}
          <div className="space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-300 flex items-center justify-between">
              <span>{currentSem.title} — Subjects ({currentSem.subjects.length})</span>
              <span className="text-accent-cyan">Total Credits: {currentSem.credits}</span>
            </h3>

            {currentSem.subjects.length === 0 ? (
              <div className="p-8 rounded-2xl bg-bg-card border border-bg-border text-center text-xs font-mono text-gray-500">
                Future semester. Subjects will be enrolled upon starting.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentSem.subjects.map(sub => {
                  const attendanceLow = sub.attendancePercent < sub.targetAttendancePercent;
                  return (
                    <div key={sub.id} className="p-5 rounded-2xl bg-bg-card border border-bg-border space-y-4 hover:border-gray-700 transition-colors">
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-[10px] font-mono text-accent-cyan font-bold">{sub.code} • Prof. {sub.professor}</span>
                          <h4 className="text-sm font-mono font-bold text-gray-100">{sub.name}</h4>
                        </div>
                        <Badge variant="cyan">{sub.credits} Credits</Badge>
                      </div>

                      {/* Attendance Tracking & Control */}
                      <div className="p-3 rounded-xl bg-bg-dark border border-bg-border/60 space-y-2">
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="text-gray-400 flex items-center gap-1">
                            Attendance:
                            {attendanceLow && (
                              <span className="text-accent-rose font-bold flex items-center gap-0.5">
                                <AlertTriangle className="w-3 h-3" /> Below target ({sub.targetAttendancePercent}%)
                              </span>
                            )}
                          </span>
                          <span className={`font-bold ${attendanceLow ? 'text-accent-rose' : 'text-accent-emerald'}`}>
                            {sub.attendancePercent}%
                          </span>
                        </div>

                        <ProgressBar
                          progress={sub.attendancePercent}
                          colorClass={attendanceLow ? 'bg-accent-rose' : 'bg-accent-emerald'}
                          heightClass="h-2"
                        />

                        <div className="flex items-center justify-between text-[11px] font-mono pt-1">
                          <span className="text-gray-500">Target Grade: {sub.targetGrade}</span>
                          <div className="flex gap-1">
                            <button
                              onClick={() => updateSubjectAttendance(sub.id, -2)}
                              className="px-2 py-0.5 rounded bg-bg-card border border-bg-border text-gray-400 hover:text-white"
                              title="Absent"
                            >
                              - Miss Class
                            </button>
                            <button
                              onClick={() => updateSubjectAttendance(sub.id, 2)}
                              className="px-2 py-0.5 rounded bg-bg-card border border-bg-border text-accent-emerald hover:bg-emerald-500/10"
                              title="Attended"
                            >
                              + Attended
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Linked Engineering Skills */}
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono text-gray-500 uppercase font-semibold">Linked Industry Skills:</span>
                        <div className="flex flex-wrap gap-1">
                          {sub.linkedSkills.map(sk => (
                            <span key={sk} className="px-2 py-0.5 rounded bg-bg-subtle text-[10px] font-mono text-accent-cyan border border-bg-border">
                              {sk}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: CGPA Calculator & Target Dial */}
      {activeTabMode === 'cgpa' && (
        <div className="max-w-3xl mx-auto p-6 rounded-2xl bg-bg-card border border-bg-border space-y-6">
          <h3 className="text-base font-mono font-bold text-gray-100 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-accent-cyan" /> 4-Year CGPA Calculator & Projection
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="p-4 rounded-xl bg-bg-dark border border-bg-border">
              <span className="text-[10px] font-mono text-gray-400 uppercase block">Cumulative CGPA</span>
              <span className="text-2xl font-mono font-extrabold text-accent-cyan">{currentCgpa} / 10</span>
              <span className="text-[10px] font-mono text-gray-500 block mt-1">{totalCreditsCompleted} credits evaluated</span>
            </div>

            <div className="p-4 rounded-xl bg-bg-dark border border-bg-border">
              <span className="text-[10px] font-mono text-gray-400 uppercase block">Target CGPA</span>
              <span className="text-2xl font-mono font-extrabold text-white">9.20 / 10</span>
              <span className="text-[10px] font-mono text-accent-emerald block mt-1">Honors Degree Target</span>
            </div>

            <div className="p-4 rounded-xl bg-bg-dark border border-bg-border">
              <span className="text-[10px] font-mono text-gray-400 uppercase block">Required Remaining GPA</span>
              <span className="text-2xl font-mono font-extrabold text-accent-amber">{requiredGpaForTarget}</span>
              <span className="text-[10px] font-mono text-gray-500 block mt-1">Across Sem 5 to Sem 8</span>
            </div>
          </div>

          {/* Semester GPA Trend */}
          <div className="space-y-3 pt-4 border-t border-bg-border">
            <h4 className="text-xs font-mono font-bold uppercase text-gray-400">Semester GPA Progression</h4>
            <div className="space-y-2">
              {semesters.filter(s => s.gpa > 0).map(s => (
                <div key={s.id} className="flex items-center justify-between text-xs font-mono p-2.5 rounded-lg bg-bg-dark border border-bg-border">
                  <span className="text-gray-300">{s.title} ({s.credits} Credits)</span>
                  <span className="font-bold text-accent-cyan">{s.gpa} GPA</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: College-to-Skill Connection Matrix */}
      {activeTabMode === 'matrix' && (
        <div className="p-6 rounded-2xl bg-bg-card border border-bg-border space-y-4">
          <h3 className="text-base font-mono font-bold text-gray-100 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent-cyan" /> College Subjects → Industry Skill Matrix
          </h3>

          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-bg-dark border border-bg-border flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-mono font-bold text-gray-100">CS202: Operating Systems</span>
                <p className="text-xs text-gray-400">Processes, Paging, Virtual Memory, Concurrency, Pthreads</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-gray-400">Transfers into:</span>
                <span className="px-2 py-1 rounded bg-accent-purple/20 text-accent-purple border border-accent-purple/40 text-xs font-mono">
                  C++, Systems Programming, Linux Kernels
                </span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-bg-dark border border-bg-border flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-mono font-bold text-gray-100">CS203: Database Management Systems</span>
                <p className="text-xs text-gray-400">SQL, B+ Tree Indexing, ACID Transactions, Normalization</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-gray-400">Transfers into:</span>
                <span className="px-2 py-1 rounded bg-accent-blue/20 text-accent-blue border border-accent-blue/40 text-xs font-mono">
                  PostgreSQL, Redis Caching, Backend System Design
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: 4-Year Engineering Timeline */}
      {activeTabMode === 'timeline' && (
        <div className="p-6 rounded-2xl bg-bg-card border border-bg-border space-y-6">
          <h3 className="text-base font-mono font-bold text-gray-100">Visual 4-Year CS Engineering Master Roadmap</h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-bg-dark border border-bg-border space-y-2">
              <span className="text-[10px] font-mono text-accent-blue uppercase font-bold">YEAR 1 — Foundation</span>
              <ul className="text-xs font-mono text-gray-300 space-y-1">
                <li>✓ C++ & Python Basics</li>
                <li>✓ Basic DSA (Arrays, Strings)</li>
                <li>✓ Git, Linux & Mathematics</li>
                <li>✓ First CLI Projects</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-bg-dark border border-accent-cyan/60 space-y-2 glow-blue">
              <span className="text-[10px] font-mono text-accent-cyan uppercase font-bold">YEAR 2 — Core Engineering (Current)</span>
              <ul className="text-xs font-mono text-gray-300 space-y-1">
                <li>→ Backend & Microservices</li>
                <li>→ DBMS, OS, Networks</li>
                <li>→ Advanced DSA & LeetCode Medium</li>
                <li>→ System Design Fundamentals</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-bg-dark border border-bg-border space-y-2">
              <span className="text-[10px] font-mono text-accent-purple uppercase font-bold">YEAR 3 — Specialization & Internships</span>
              <ul className="text-xs font-mono text-gray-400 space-y-1">
                <li>○ AI / ML & Distributed Systems</li>
                <li>○ Tier-1 SWE Internship</li>
                <li>○ Open Source Contributions</li>
                <li>○ Large Architecture Projects</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-bg-dark border border-bg-border space-y-2">
              <span className="text-[10px] font-mono text-accent-emerald uppercase font-bold">YEAR 4 — Placements & Graduation</span>
              <ul className="text-xs font-mono text-gray-400 space-y-1">
                <li>○ Full-time Placement Interviews</li>
                <li>○ Senior Capstone Project</li>
                <li>○ Competitive Programming</li>
                <li>○ Graduation & Offers</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
