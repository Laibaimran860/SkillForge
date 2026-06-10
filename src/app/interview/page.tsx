"use client";

import React, { useState, useEffect } from 'react';
import { addInterviewSession, getInterviews, InterviewSession } from '@/utils/storage';

interface QuestionTemplate {
  role: string;
  questions: string[];
}

const QUESTION_TEMPLATES: QuestionTemplate[] = [
  {
    role: "Frontend React Developer",
    questions: [
      "Explain how React's Virtual DOM works and what reconciliation is.",
      "What is the difference between client-side rendering (CSR) and server-side rendering (SSR) in Next.js, and when should you use each?",
      "How do you manage global state in React, and how can you optimize components to prevent unnecessary re-renders?"
    ]
  },
  {
    role: "Backend Python Engineer",
    questions: [
      "Explain the difference between relational SQL and document-based NoSQL databases. When would you choose one over the other?",
      "What is database indexing? Explain how it improves read speeds and what impact it has on write operations.",
      "How do Python generator functions work under the hood? What are the benefits of using the 'yield' keyword instead of returning lists?"
    ]
  },
  {
    role: "DevOps Cloud Engineer",
    questions: [
      "Explain what Docker containerization is and how it differs from traditional OS virtualization (VMs).",
      "What is continuous integration and deployment (CI/CD)? Describe how you would configure a pipeline to build and test a web app.",
      "What is Infrastructure as Code (IaC)? What advantages does it provide for provisioning cloud resources?"
    ]
  }
];

export default function InterviewPage() {
  const [selectedRoleIndex, setSelectedRoleIndex] = useState(0);
  const [selectedQuestionIndex, setSelectedQuestionIndex] = useState(0);
  const [customQuestion, setCustomQuestion] = useState('');
  const [userAnswer, setUserAnswer] = useState('');
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Results
  const [activeReview, setActiveReview] = useState<{
    score: number;
    strengths: string[];
    weaknesses: string[];
    suggestions: string[];
  } | null>(null);

  // History list
  const [history, setHistory] = useState<InterviewSession[]>([]);

  useEffect(() => {
    setHistory(getInterviews());
  }, []);

  const currentRole = QUESTION_TEMPLATES[selectedRoleIndex];
  const currentQuestionText = isCustomMode 
    ? customQuestion 
    : currentRole.questions[selectedQuestionIndex];

  const handleRoleChange = (idx: number) => {
    setSelectedRoleIndex(idx);
    setSelectedQuestionIndex(0);
    setActiveReview(null);
    setUserAnswer('');
  };

  const handleQuestionChange = (idx: number) => {
    setSelectedQuestionIndex(idx);
    setActiveReview(null);
    setUserAnswer('');
  };

  const handleToggleCustom = (custom: boolean) => {
    setIsCustomMode(custom);
    setActiveReview(null);
    setUserAnswer('');
    if (custom) {
      setCustomQuestion('Explain the main principles of object-oriented programming (OOP).');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentQuestionText.trim() || !userAnswer.trim()) return;

    setIsLoading(true);
    setError(null);
    setActiveReview(null);

    try {
      const response = await fetch('/api/mock-interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: currentQuestionText,
          userAnswer
        })
      });

      if (!response.ok) {
        throw new Error('Failed to evaluate interview response from server API');
      }

      const data = await response.json();
      
      const newReview = {
        score: data.score,
        strengths: data.strengths,
        weaknesses: data.weaknesses,
        suggestions: data.suggestions
      };

      setActiveReview(newReview);

      // Save to localStorage history
      const savedSession = addInterviewSession({
        question: currentQuestionText,
        answer: userAnswer,
        score: data.score,
        strengths: data.strengths,
        weaknesses: data.weaknesses,
        suggestions: data.suggestions
      });

      // Update local history state
      setHistory(prev => [savedSession, ...prev]);

    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'Something went wrong during mock evaluation.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setUserAnswer('');
    setActiveReview(null);
  };

  return (
    <div className="space-y-10 relative z-10">
      {/* Page Header */}
      <div className="border-b border-white/5 pb-6">
        <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-150 to-indigo-300">
          Mock Interview Board
        </h1>
        <p className="text-gray-400 mt-1 text-sm">
          Select a role, answer technical interview questions, and receive detailed scores, strengths, and suggestions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main interactive form card (Left/Center Column) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Controls Panel */}
          <div className="glass-panel p-6 rounded-2xl space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <h2 className="text-lg font-bold text-white flex items-center">
                <span className="w-2.5 h-2.5 rounded-full bg-pink-500 mr-2.5 shadow-[0_0_10px_rgba(244,63,94,0.8)]" />
                Select Role & Question
              </h2>

              <div className="flex bg-white/5 p-1 rounded-xl border border-white/5 text-xs font-semibold">
                <button
                  onClick={() => handleToggleCustom(false)}
                  className={`px-3 py-1.5 rounded-lg transition-all ${!isCustomMode ? 'bg-indigo-600 text-white shadow' : 'text-gray-400 hover:text-white'}`}
                >
                  Templates
                </button>
                <button
                  onClick={() => handleToggleCustom(true)}
                  className={`px-3 py-1.5 rounded-lg transition-all ${isCustomMode ? 'bg-indigo-600 text-white shadow' : 'text-gray-400 hover:text-white'}`}
                >
                  Custom
                </button>
              </div>
            </div>

            {/* Templates inputs */}
            {!isCustomMode ? (
              <div className="space-y-4">
                {/* Role select */}
                <div className="grid grid-cols-3 gap-3">
                  {QUESTION_TEMPLATES.map((tpl, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleRoleChange(idx)}
                      className={`p-3 rounded-xl text-center text-xs font-bold border transition-all truncate ${
                        selectedRoleIndex === idx 
                          ? 'bg-pink-500/15 border-pink-500 text-white shadow-[0_0_12px_rgba(244,63,94,0.15)]'
                          : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10 text-gray-300'
                      }`}
                    >
                      {tpl.role.split(' ')[0]}
                    </button>
                  ))}
                </div>

                {/* Question switcher */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-400">Select Question</label>
                  <div className="space-y-2">
                    {currentRole.questions.map((q, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleQuestionChange(idx)}
                        className={`w-full p-3.5 rounded-xl border text-left text-xs font-medium leading-relaxed transition-all flex justify-between items-center group ${
                          selectedQuestionIndex === idx
                            ? 'bg-white/10 border-white/20 text-white font-semibold'
                            : 'bg-white/5 border-white/5 hover:bg-white/8 hover:border-white/10 text-gray-300'
                        }`}
                      >
                        <span className="truncate max-w-[90%]">{q}</span>
                        <span className={`text-pink-400 text-xs font-bold shrink-0 ml-2 ${selectedQuestionIndex === idx ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                          Active
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              /* Custom question input */
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-400">Custom Interview Question</label>
                <input
                  type="text"
                  required
                  placeholder="Enter a custom technical interview question to practice..."
                  value={customQuestion}
                  onChange={(e) => setCustomQuestion(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl glass-input text-sm text-white placeholder-gray-500"
                />
              </div>
            )}
          </div>

          {/* Active Question Box & Form */}
          <div className="glass-panel p-6 sm:p-8 rounded-2xl space-y-6">
            <div className="bg-white/[0.02] border border-white/5 p-4 rounded-xl">
              <span className="text-[10px] font-extrabold text-pink-400 uppercase tracking-widest block mb-1">Question Prompt</span>
              <p className="text-sm font-semibold text-white leading-relaxed">
                {currentQuestionText}
              </p>
            </div>

            {!activeReview && !isLoading && (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <label className="text-gray-300">Your written answer response</label>
                    <span className={`transition-colors ${
                      userAnswer.length === 0 ? 'text-gray-500' :
                      userAnswer.split(/\s+/).filter(Boolean).length < 15 ? 'text-yellow-400' : 'text-emerald-400'
                    }`}>
                      {userAnswer.split(/\s+/).filter(Boolean).length} words
                    </span>
                  </div>
                  <textarea
                    required
                    rows={6}
                    placeholder="Structure your answer here. Include technical details, examples, definitions, and your experience..."
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    className="w-full p-4 rounded-xl glass-input text-xs text-white placeholder-gray-500 leading-relaxed font-light resize-none"
                  />
                </div>

                {error && (
                  <p className="text-xs text-red-400 font-medium bg-red-500/10 px-4 py-2 rounded-lg border border-red-500/20">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isLoading || !userAnswer.trim()}
                  className="w-full py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 transition-all duration-300 shadow-[0_0_20px_rgba(99,102,241,0.3)] disabled:opacity-50 flex items-center justify-center space-x-2"
                >
                  <span>Submit Answer for Evaluation</span>
                </button>
              </form>
            )}

            {/* AI Grading Loader */}
            {isLoading && (
              <div className="p-8 text-center flex flex-col items-center justify-center space-y-4">
                <svg className="animate-spin h-8 w-8 text-pink-500" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <div>
                  <h3 className="text-sm font-bold text-white">AI Evaluation Agent Running...</h3>
                  <p className="text-[10px] text-gray-450 mt-1">
                    Analyzing content length, vocabulary density, and syntax relevance to structure feedback.
                  </p>
                </div>
              </div>
            )}

            {/* Results Review Panel */}
            {activeReview && !isLoading && (
              <div className="space-y-6 border-t border-white/5 pt-6 animate-fadeIn">
                
                {/* Score gauge header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/[0.02] border border-white/5 p-4 rounded-xl">
                  <div>
                    <h3 className="text-sm font-bold text-white">Evaluation Feedback</h3>
                    <p className="text-[10px] text-gray-400 mt-0.5">Rating response against typical interviewer rubrics.</p>
                  </div>

                  <div className="flex items-center space-x-3">
                    <span className="text-[10px] font-bold text-gray-400">Score Rating:</span>
                    <div className={`px-3.5 py-1 rounded-full text-sm font-extrabold border ${
                      activeReview.score >= 8 ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.1)]' :
                      activeReview.score >= 5 ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400 shadow-[0_0_10px_rgba(245,158,11,0.1)]' :
                      'bg-red-500/10 border-red-500/30 text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.1)]'
                    }`}>
                      {activeReview.score} / 10
                    </div>
                  </div>
                </div>

                {/* Strengths & Weaknesses Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Strengths */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-extrabold text-emerald-400 uppercase tracking-wide flex items-center">
                      <svg className="w-4 h-4 mr-1 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Identified Strengths
                    </span>
                    <ul className="space-y-2 text-xs text-gray-300 font-light pl-1">
                      {activeReview.strengths.map((str, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="text-emerald-500 font-bold mr-2">•</span>
                          <span className="leading-relaxed">{str}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Weaknesses */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-extrabold text-red-400 uppercase tracking-wide flex items-center">
                      <svg className="w-4 h-4 mr-1 text-red-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      Areas to Improve
                    </span>
                    <ul className="space-y-2 text-xs text-gray-300 font-light pl-1">
                      {activeReview.weaknesses.map((weak, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="text-red-500 font-bold mr-2">•</span>
                          <span className="leading-relaxed">{weak}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Suggestions / Action Items */}
                <div className="space-y-3 border-t border-white/5 pt-5">
                  <span className="text-[10px] font-extrabold text-blue-400 uppercase tracking-wide flex items-center">
                    <svg className="w-4 h-4 mr-1 text-blue-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    Actionable Improvement Tips
                  </span>
                  <div className="space-y-2 pl-1">
                    {activeReview.suggestions.map((sug, idx) => (
                      <div key={idx} className="bg-white/[0.01] border border-white/5 p-3 rounded-xl flex items-start text-xs text-gray-300 font-light">
                        <span className="text-blue-400 font-bold mr-2.5">💡</span>
                        <span className="leading-relaxed">{sug}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    onClick={handleReset}
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl transition-all"
                  >
                    Try Another Answer
                  </button>
                </div>

              </div>
            )}

          </div>

        </div>

        {/* History column (Right Column) */}
        <div className="glass-panel p-6 rounded-2xl space-y-6 h-fit max-h-[85vh] overflow-y-auto">
          <h3 className="text-base font-bold text-white flex items-center justify-between border-b border-white/5 pb-3">
            <span>Interview Log</span>
            <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-gray-400 font-medium">{history.length}</span>
          </h3>

          {history.length === 0 ? (
            <p className="text-gray-400 text-xs text-center py-8">
              No completed sessions in this browser yet. Submit your first answer to start logging.
            </p>
          ) : (
            <div className="space-y-4">
              {history.map((session) => (
                <div 
                  key={session.id}
                  className="bg-white/[0.02] border border-white/5 p-4 rounded-xl space-y-2 hover:bg-white/[0.04] transition-colors"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-gray-400 font-bold">
                      {new Date(session.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                      session.score >= 8 ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-450' :
                      session.score >= 5 ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-450' :
                      'bg-red-500/10 border-red-500/20 text-red-450'
                    }`}>
                      {session.score}/10
                    </span>
                  </div>

                  <p className="text-xs font-bold text-white line-clamp-2 leading-relaxed">
                    {session.question}
                  </p>
                  
                  <p className="text-[10px] text-gray-450 line-clamp-3 leading-relaxed font-light">
                    Answer: &quot;{session.answer}&quot;
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
