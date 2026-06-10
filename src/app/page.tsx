import React from 'react';
import Link from 'next/link';

export default function Home() {
  const features = [
    {
      title: "AI Roadmap Generator",
      description: "Convert any career goal into a structured, personalized 4-week learning curriculum. Focus only on what matters.",
      icon: (
        <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
      ),
      badge: "Dynamic"
    },
    {
      title: "Smart Quizzes",
      description: "Test your skills on topics like React, Python, and SQL with dynamically generated multiple-choice questions.",
      icon: (
        <svg className="w-6 h-6 text-purple-450" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      badge: "Evaluated"
    },
    {
      title: "Mock Interviews",
      description: "Practice technical questions under pressure. Submit answers to get a score, list of strengths, and action plans.",
      icon: (
        <svg className="w-6 h-6 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      badge: "Instant Review"
    },
    {
      title: "Progress Dashboard",
      description: "Monitor your overall metrics. Track roadmap checkbox completion, quiz averages, and mock interviews from one unified board.",
      icon: (
        <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.003 9.003 0 1020.945 13H11V3.055z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
        </svg>
      ),
      badge: "Unified State"
    }
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] relative z-10">
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mt-8 md:mt-16 mb-16">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-xs font-semibold mb-6 animate-pulse">
          <span>🚀 Introducing SkillForge AI v1.0 MVP</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-indigo-300">
          Forge Your Path to <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 text-glow-purple">Tech Mastery</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed font-light">
          An AI-powered SaaS companion that dynamically structures personalized learning roadmaps, grades targeted quizzes, and evaluates mock coding interviews.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/dashboard"
            className="px-8 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 transition-all duration-300 shadow-[0_0_30px_rgba(99,102,241,0.4)] hover:shadow-[0_0_35px_rgba(99,102,241,0.6)] transform hover:scale-[1.02] text-center w-full sm:w-auto"
          >
            Get Started Free
          </Link>
          <Link
            href="/roadmap"
            className="px-8 py-4 rounded-xl font-semibold text-gray-250 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 text-center w-full sm:w-auto"
          >
            Generate Roadmap
          </Link>
        </div>
      </div>

      {/* Feature Section Grid */}
      <div className="w-full mt-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            Powered by Specialized AI Agents
          </h2>
          <p className="text-gray-400 mt-2 text-sm">
            Everything you need to level up and land your dream tech job.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, idx) => (
            <div 
              key={idx}
              className="glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-lg bg-white/5 border border-white/10 shadow-inner">
                    {feature.icon}
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20">
                    {feature.badge}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2">
                  {feature.title}
                </h3>
                
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {feature.description}
                </p>
              </div>

              <div>
                <Link
                  href={
                    feature.title.includes("Roadmap") ? "/roadmap" :
                    feature.title.includes("Quiz") ? "/quiz" :
                    feature.title.includes("Interview") ? "/interview" : "/dashboard"
                  }
                  className="text-sm font-semibold text-indigo-400 hover:text-indigo-300 flex items-center group/link"
                >
                  Explore feature
                  <svg className="w-4 h-4 ml-1 transform group-hover/link:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Foot banner */}
      <div className="w-full border-t border-white/5 mt-24 pt-8 text-center text-xs text-gray-500">
        <p>© {new Date().getFullYear()} SkillForge AI. Hackathon-ready MVP. Developed in Pair Programming Mode.</p>
      </div>
    </div>
  );
}
