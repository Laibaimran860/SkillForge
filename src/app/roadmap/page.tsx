"use client";

import React, { useState, useEffect } from 'react';
import { getRoadmap, saveRoadmap, updateTaskCompletion, Roadmap, clearRoadmap } from '@/utils/storage';

export default function RoadmapPage() {
  const [goal, setGoal] = useState('');
  const [skillLevel, setSkillLevel] = useState('Beginner');
  const [activeRoadmap, setActiveRoadmap] = useState<Roadmap | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load existing roadmap on mount
  useEffect(() => {
    setActiveRoadmap(getRoadmap());
  }, []);

  const handlePresetSelect = (presetGoal: string) => {
    setGoal(presetGoal);
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/generate-roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goal, skillLevel })
      });

      if (!response.ok) {
        throw new Error('Failed to generate roadmap from server API');
      }

      const data: Roadmap = await response.json();
      saveRoadmap(data);
      setActiveRoadmap(data);
    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleTask = (weekNum: number, taskId: string, currentCompleted: boolean) => {
    const updated = updateTaskCompletion(weekNum, taskId, !currentCompleted);
    if (updated) {
      setActiveRoadmap(updated);
    }
  };

  const handleClear = () => {
    if (confirm("Are you sure you want to discard your current roadmap and progress?")) {
      clearRoadmap();
      setActiveRoadmap(null);
      setGoal('');
    }
  };

  // Calculate local progress percentage
  const getProgressPercent = () => {
    if (!activeRoadmap) return 0;
    let total = 0;
    let completed = 0;
    activeRoadmap.weeks.forEach(w => {
      total += w.tasks.length;
      completed += w.tasks.filter(t => t.completed).length;
    });
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  return (
    <div className="space-y-10 relative z-10">
      {/* Page Title */}
      <div className="border-b border-white/5 pb-6">
        <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-150 to-indigo-300">
          AI Learning Roadmap Generator
        </h1>
        <p className="text-gray-400 mt-1 text-sm">
          Define your target position or tech stack to receive a custom-tailored 4-week roadmap with weekly tasks.
        </p>
      </div>

      {/* Main interface layout */}
      {!activeRoadmap ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Inputs Panel */}
          <div className="lg:col-span-2 glass-panel p-6 sm:p-8 rounded-2xl space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 mr-2.5 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
              Configure Learning Goal
            </h2>

            <form onSubmit={handleGenerate} className="space-y-6">
              {/* Goal Input */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-300 block">
                  What is your career goal or tech stack?
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Frontend React Developer, Python Data Analyst, Kubernetes Administrator..."
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl glass-input text-sm text-white placeholder-gray-500"
                />
              </div>

              {/* Skill level dropdown */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-300 block">
                  Current Skill Level
                </label>
                <select
                  value={skillLevel}
                  onChange={(e) => setSkillLevel(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#0d0a25] border border-white/10 text-sm text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                >
                  <option value="Beginner">Beginner — Starting from fundamentals</option>
                  <option value="Intermediate">Intermediate — Has basic coding knowledge</option>
                  <option value="Advanced">Advanced — Seeks scaling, optimization & design patterns</option>
                </select>
              </div>

              {error && (
                <p className="text-sm text-red-400 font-medium bg-red-500/10 px-4 py-2 rounded-lg border border-red-500/20">
                  {error}
                </p>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={isLoading || !goal.trim()}
                className="w-full py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 transition-all duration-300 shadow-[0_0_20px_rgba(99,102,241,0.3)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Synthesizing Plan...</span>
                  </>
                ) : (
                  <span>Generate Roadmap</span>
                )}
              </button>
            </form>
          </div>

          {/* Quick Presets Panel */}
          <div className="glass-panel p-6 rounded-2xl space-y-6">
            <h3 className="text-base font-bold text-white">Popular Career Paths</h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              Select one of our pre-configured careers to quickly auto-populate the input fields:
            </p>

            <div className="space-y-3">
              {[
                { name: "Frontend Developer (React)", label: "Frontend Developer" },
                { name: "Backend Engineer (Node/API)", label: "Backend Engineer" },
                { name: "Data Scientist & AI Engineer", label: "Data Scientist" },
                { name: "DevOps Cloud Engineer", label: "DevOps Engineer" }
              ].map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => handlePresetSelect(preset.name)}
                  className="w-full p-3.5 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 hover:border-indigo-500/50 transition-all text-left text-xs font-semibold text-gray-250 flex justify-between items-center group"
                >
                  <span>{preset.name}</span>
                  <span className="text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity font-extrabold ml-2">→</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Roadmap Rendering Panel */
        <div className="space-y-8">
          
          {/* Active stats bar */}
          <div className="glass-panel p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-1">
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">Active Curriculum</span>
              <h2 className="text-2xl font-bold text-white">{activeRoadmap.goal}</h2>
              <p className="text-xs text-gray-400">
                Skill Level: <strong className="text-white">{activeRoadmap.skillLevel}</strong> | Duration: <strong>4 Weeks</strong>
              </p>
            </div>

            <div className="flex items-center space-x-6 w-full md:w-auto">
              <div className="flex flex-col space-y-1 w-full md:w-[200px]">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">Curriculum Progress</span>
                  <span className="font-bold text-indigo-400">{getProgressPercent()}%</span>
                </div>
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full transition-all duration-350"
                    style={{ width: `${getProgressPercent()}%` }}
                  />
                </div>
              </div>

              <button
                onClick={handleClear}
                className="px-4 py-2.5 text-xs font-semibold text-gray-300 hover:text-white bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl transition-all whitespace-nowrap self-end md:self-center"
              >
                Discard Plan
              </button>
            </div>
          </div>

          {/* Weeks Display */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {activeRoadmap.weeks.map((week) => (
              <div key={week.week} className="glass-panel p-6 rounded-2xl flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                      Week {week.week}
                    </span>
                    <span className="text-[10px] text-gray-450 font-medium">
                      {week.tasks.filter(t => t.completed).length} of {week.tasks.length} Completed
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">{week.title}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed mb-6">{week.description}</p>
                </div>

                <div className="space-y-3 border-t border-white/5 pt-4">
                  {week.tasks.map((task) => (
                    <label 
                      key={task.id} 
                      className={`flex items-start space-x-3 p-3.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                        task.completed 
                          ? 'bg-emerald-500/5 border-emerald-500/20 text-gray-400 line-through' 
                          : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10 text-gray-200'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => handleToggleTask(week.week, task.id, task.completed)}
                        className="mt-0.5 rounded border-white/10 bg-[#0d0a25] text-indigo-600 focus:ring-indigo-500 focus:ring-offset-0 focus:ring-1 cursor-pointer w-4 h-4"
                      />
                      <span className="text-xs font-medium leading-relaxed">{task.text}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
