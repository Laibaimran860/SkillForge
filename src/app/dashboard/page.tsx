"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { getDashboardStats, DashboardStats } from '@/utils/storage';

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    // Read stats from localStorage after mount to avoid hydration mismatch
    setStats(getDashboardStats());
  }, []);

  const resetStats = () => {
    if (confirm("Are you sure you want to reset all your progress data? This will clear your active roadmap, quiz history, and interview records.")) {
      localStorage.clear();
      setStats(getDashboardStats());
    }
  };

  const currentStats = stats || {
    roadmapGoal: null,
    roadmapLevel: null,
    roadmapCompletion: 0,
    quizAverage: 0,
    quizCount: 0,
    interviewAverage: 0,
    interviewCount: 0
  };

  return (
    <div className="space-y-10 relative z-10">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-150 to-indigo-300">
            Developer Dashboard
          </h1>
          <p className="text-gray-400 mt-1 text-sm">
            Monitor your training progress, quiz performance, and interview readiness feedback.
          </p>
        </div>
        
        {stats && (stats.roadmapGoal || stats.quizCount > 0 || stats.interviewCount > 0) && (
          <button
            onClick={resetStats}
            className="px-4 py-2 text-xs font-semibold text-red-400 bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 rounded-lg transition-all self-start md:self-center"
          >
            Reset Progress Data
          </button>
        )}
      </div>

      {/* Progress Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Card 1: Roadmap Completion */}
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-blue-500 flex flex-col justify-between h-[220px]">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold text-gray-450">Active Roadmap</span>
              <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/25">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
            </div>
            
            <h3 className="text-lg font-bold text-white truncate max-w-[220px]">
              {currentStats.roadmapGoal ? currentStats.roadmapGoal : "No Active Roadmap"}
            </h3>
            <p className="text-xs text-gray-400 mt-1">
              {currentStats.roadmapLevel ? `${currentStats.roadmapLevel} Level` : "Generate a new roadmap to start"}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-end text-xs">
              <span className="text-gray-400 font-medium">Completion Rate</span>
              <span className="text-blue-400 font-bold text-sm">{currentStats.roadmapCompletion}%</span>
            </div>
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
              <div 
                className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${currentStats.roadmapCompletion}%` }}
              />
            </div>
          </div>
        </div>

        {/* Card 2: Quiz Average */}
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-purple-500 flex flex-col justify-between h-[220px]">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold text-gray-450">Quiz Average Score</span>
              <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/25">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
            </div>
            
            <h3 className="text-3xl font-extrabold text-white">
              {currentStats.quizCount > 0 ? `${currentStats.quizAverage}%` : "—"}
            </h3>
            <p className="text-xs text-gray-400 mt-1">
              {currentStats.quizCount > 0 ? `Based on ${currentStats.quizCount} quiz attempts` : "No quiz attempts yet"}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-end text-xs">
              <span className="text-gray-400 font-medium">Evaluation Level</span>
              <span className="text-purple-400 font-bold">
                {currentStats.quizCount === 0 ? "Pending" : 
                 currentStats.quizAverage >= 85 ? "Expert (A)" :
                 currentStats.quizAverage >= 70 ? "Proficient (B)" : "Needs Work (C)"}
              </span>
            </div>
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
              <div 
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${currentStats.quizAverage || 0}%` }}
              />
            </div>
          </div>
        </div>

        {/* Card 3: Interview Score */}
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-pink-500 flex flex-col justify-between h-[220px]">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold text-gray-450">Interview Avg Score</span>
              <div className="p-2 rounded-lg bg-pink-500/10 text-pink-400 border border-pink-500/25">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            
            <h3 className="text-3xl font-extrabold text-white">
              {currentStats.interviewCount > 0 ? `${currentStats.interviewAverage}/10` : "—"}
            </h3>
            <p className="text-xs text-gray-400 mt-1">
              {currentStats.interviewCount > 0 ? `Based on ${currentStats.interviewCount} submissions` : "No mock interviews yet"}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-end text-xs">
              <span className="text-gray-400 font-medium">Communication Rating</span>
              <span className="text-pink-400 font-bold">
                {currentStats.interviewCount === 0 ? "Pending" :
                 currentStats.interviewAverage >= 8 ? "Strong Hire" :
                 currentStats.interviewAverage >= 6 ? "Moderate Hire" : "Develop"}
              </span>
            </div>
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
              <div 
                className="bg-gradient-to-r from-pink-500 to-indigo-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${(currentStats.interviewAverage * 10) || 0}%` }}
              />
            </div>
          </div>
        </div>

      </div>

      {/* Feature Action Panels */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-white">
          Active Modules
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Roadmap Trigger */}
          <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between space-y-4">
            <div>
              <h3 className="text-lg font-bold text-white">AI Roadmap Board</h3>
              <p className="text-gray-400 text-xs mt-2 leading-relaxed">
                Generate dynamic structured weekly targets matching your tech career goal, then check off tasks as you finish them.
              </p>
            </div>
            <Link
              href="/roadmap"
              className="w-full py-2.5 rounded-lg text-center text-xs font-semibold text-white bg-blue-600/20 border border-blue-500/30 hover:bg-blue-600/30 transition-all"
            >
              {currentStats.roadmapGoal ? "View Learning Plan" : "Generate Roadmap"}
            </Link>
          </div>

          {/* Quiz Trigger */}
          <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between space-y-4">
            <div>
              <h3 className="text-lg font-bold text-white">Smart Quiz Board</h3>
              <p className="text-gray-400 text-xs mt-2 leading-relaxed">
                Select a programming core (React, SQL, Python, or custom) and answer multiple-choice questions with real-time score analytics.
              </p>
            </div>
            <Link
              href="/quiz"
              className="w-full py-2.5 rounded-lg text-center text-xs font-semibold text-white bg-purple-600/20 border border-purple-500/30 hover:bg-purple-600/30 transition-all"
            >
              Start Practice Quiz
            </Link>
          </div>

          {/* Interview Trigger */}
          <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between space-y-4">
            <div>
              <h3 className="text-lg font-bold text-white">Mock Interview Board</h3>
              <p className="text-gray-400 text-xs mt-2 leading-relaxed">
                Respond to common job questions. Receive structured ratings highlighting strengths, weaknesses, and improvement tips.
              </p>
            </div>
            <Link
              href="/interview"
              className="w-full py-2.5 rounded-lg text-center text-xs font-semibold text-white bg-pink-600/20 border border-pink-500/30 hover:bg-pink-600/30 transition-all"
            >
              Practice Interview
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
