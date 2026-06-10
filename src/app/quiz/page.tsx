"use client";

import React, { useState } from 'react';
import { addQuizSession } from '@/utils/storage';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export default function QuizPage() {
  const [topic, setTopic] = useState('');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [scorePercentage, setScorePercentage] = useState(0);

  const handlePresetSelect = (presetTopic: string) => {
    setTopic(presetTopic);
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setIsLoading(true);
    setError(null);
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setShowResults(false);

    try {
      const response = await fetch('/api/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic })
      });

      if (!response.ok) {
        throw new Error('Failed to generate quiz from server API');
      }

      const data = await response.json();
      if (data.questions && data.questions.length > 0) {
        setQuestions(data.questions);
      } else {
        throw new Error('No questions returned for this topic');
      }
    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectOption = (option: string) => {
    const questionId = questions[currentQuestionIndex].id;
    setUserAnswers({
      ...userAnswers,
      [questionId]: option
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmitQuiz = () => {
    // Verify all questions are answered
    const unansweredCount = questions.filter(q => !userAnswers[q.id]).length;
    if (unansweredCount > 0) {
      if (!confirm(`You have ${unansweredCount} unanswered questions. Are you sure you want to submit?`)) {
        return;
      }
    }

    // Calculate score
    let correctCount = 0;
    questions.forEach(q => {
      if (userAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    const percent = Math.round((correctCount / questions.length) * 100);
    setScorePercentage(percent);

    // Save to localStorage
    addQuizSession({
      topic,
      score: percent,
      correctCount,
      totalQuestions: questions.length
    });

    setShowResults(true);
  };

  const handleReset = () => {
    setQuestions([]);
    setTopic('');
    setUserAnswers({});
    setCurrentQuestionIndex(0);
    setShowResults(false);
  };

  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;
  const isAnswered = currentQuestion && userAnswers[currentQuestion.id] !== undefined;

  return (
    <div className="space-y-10 relative z-10">
      {/* Header */}
      <div className="border-b border-white/5 pb-6">
        <h1 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-150 to-indigo-300">
          Smart Quiz Board
        </h1>
        <p className="text-gray-400 mt-1 text-sm">
          Test your programming skills. Choose a preset or define a custom topic to practice multiple-choice questions.
        </p>
      </div>

      {/* Mode Selector Panel (No quiz running, no results shown) */}
      {!isLoading && questions.length === 0 && !showResults && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Form inputs */}
          <div className="lg:col-span-2 glass-panel p-6 sm:p-8 rounded-2xl space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-500 mr-2.5 shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
              Configure Practice Topic
            </h2>

            <form onSubmit={handleGenerate} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-300 block">
                  Enter technology or programming topic
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. React hooks, Python dictionary, Postgres SQL joins, Git merge, Docker..."
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl glass-input text-sm text-white placeholder-gray-500"
                />
              </div>

              {error && (
                <p className="text-sm text-red-400 font-medium bg-red-500/10 px-4 py-2 rounded-lg border border-red-500/20">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={isLoading || !topic.trim()}
                className="w-full py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 transition-all duration-300 shadow-[0_0_20px_rgba(99,102,241,0.3)] disabled:opacity-50 flex items-center justify-center space-x-2"
              >
                <span>Draft Quiz Questions</span>
              </button>
            </form>
          </div>

          {/* Preset Topics */}
          <div className="glass-panel p-6 rounded-2xl space-y-6">
            <h3 className="text-base font-bold text-white">Preset Topics</h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              Select one of our popular programming frameworks for a targeted quiz:
            </p>

            <div className="grid grid-cols-2 gap-3">
              {["React", "Python", "SQL", "TypeScript"].map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => handlePresetSelect(preset)}
                  className={`p-3.5 rounded-xl text-xs font-semibold border transition-all text-center ${
                    topic.toLowerCase() === preset.toLowerCase()
                      ? 'bg-purple-600/30 border-purple-500 text-white'
                      : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10 text-gray-200'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Loading Screen */}
      {isLoading && (
        <div className="glass-panel p-12 rounded-2xl text-center flex flex-col items-center justify-center space-y-6 max-w-2xl mx-auto">
          <svg className="animate-spin h-10 w-10 text-purple-500" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <div>
            <h3 className="text-lg font-bold text-white">Generating Quiz Questions...</h3>
            <p className="text-xs text-gray-400 mt-1">
              Curating structured questions for <strong className="text-purple-400">&quot;{topic}&quot;</strong> along with detailed answer reviews.
            </p>
          </div>
        </div>
      )}

      {/* Active Quiz Questionnaire */}
      {!isLoading && questions.length > 0 && !showResults && (
        <div className="max-w-3xl mx-auto space-y-6">
          
          {/* Progress header */}
          <div className="flex justify-between items-center text-xs text-gray-400">
            <span>Topic: <strong className="text-white">{topic}</strong></span>
            <span>Question {currentQuestionIndex + 1} of {totalQuestions}</span>
          </div>

          <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden border border-white/5">
            <div 
              className="bg-purple-500 h-full rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
            />
          </div>

          {/* Question Box */}
          <div className="glass-panel p-6 sm:p-8 rounded-2xl space-y-6">
            <h3 className="text-lg font-bold text-white leading-relaxed">
              {currentQuestion.question}
            </h3>

            {/* Answer Options Grid */}
            <div className="space-y-3.5">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = userAnswers[currentQuestion.id] === option;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(option)}
                    className={`w-full p-4 rounded-xl text-left text-xs font-semibold border transition-all duration-150 flex justify-between items-center ${
                      isSelected
                        ? 'bg-purple-600/20 border-purple-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.15)]'
                        : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10 text-gray-250'
                    }`}
                  >
                    <span>{option}</span>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      isSelected ? 'border-purple-400 bg-purple-500' : 'border-white/20'
                    }`}>
                      {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Navigation controls */}
          <div className="flex justify-between items-center gap-4">
            <button
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
              className="px-5 py-3 rounded-xl text-xs font-semibold text-gray-300 hover:text-white bg-white/5 border border-white/10 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              Previous Question
            </button>

            {currentQuestionIndex === totalQuestions - 1 ? (
              <button
                onClick={handleSubmitQuiz}
                className="px-6 py-3 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all duration-300 shadow-[0_0_15px_rgba(168,85,247,0.3)]"
              >
                Submit Answers
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={!isAnswered}
                className="px-6 py-3 rounded-xl text-xs font-semibold text-white bg-indigo-650 hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Next Question
              </button>
            )}
          </div>

        </div>
      )}

      {/* Quiz Results Page */}
      {showResults && (
        <div className="max-w-3xl mx-auto space-y-8">
          
          {/* Score overview card */}
          <div className="glass-panel p-8 rounded-2xl text-center space-y-6">
            <span className="text-xs font-bold text-purple-400 uppercase tracking-widest">Assessment Completed</span>
            
            <div className="flex justify-center">
              <div className={`w-32 h-32 rounded-full border-4 flex flex-col items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.15)] ${
                scorePercentage >= 80 ? 'border-emerald-500' :
                scorePercentage >= 60 ? 'border-yellow-500' : 'border-red-500'
              }`}>
                <span className="text-3xl font-extrabold text-white">{scorePercentage}%</span>
                <span className="text-[10px] text-gray-400 mt-1">Quiz Score</span>
              </div>
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white">
                {scorePercentage >= 80 ? "Excellent Job!" :
                 scorePercentage >= 60 ? "Good Effort!" : "Requires Revision"}
              </h3>
              <p className="text-xs text-gray-400">
                You correctly answered {questions.filter(q => userAnswers[q.id] === q.correctAnswer).length} of {questions.length} questions on topic <strong className="text-white">&quot;{topic}&quot;</strong>.
              </p>
            </div>

            <button
              onClick={handleReset}
              className="px-6 py-3 rounded-xl text-xs font-semibold text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
            >
              Start Another Quiz
            </button>
          </div>

          {/* Question Explanations List */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center">
              <svg className="w-5 h-5 text-indigo-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Detailed Answer Reviews
            </h3>

            {questions.map((q, qidx) => {
              const userAnswer = userAnswers[q.id];
              const isCorrect = userAnswer === q.correctAnswer;
              
              return (
                <div 
                  key={q.id}
                  className={`glass-panel p-6 rounded-2xl border ${
                    isCorrect ? 'border-emerald-500/20' : 'border-red-500/20'
                  }`}
                >
                  <div className="flex justify-between items-start gap-4 mb-3">
                    <span className="text-xs font-bold text-gray-400">Question {qidx + 1}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                      isCorrect 
                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                        : 'bg-red-500/10 border-red-500/20 text-red-400'
                    }`}>
                      {isCorrect ? 'Correct' : 'Incorrect'}
                    </span>
                  </div>

                  <h4 className="text-sm font-semibold text-white mb-4 leading-relaxed">{q.question}</h4>

                  {/* Options review */}
                  <div className="space-y-2 mb-4">
                    {q.options.map((opt, oidx) => {
                      const isOptionCorrect = opt === q.correctAnswer;
                      const isOptionUserSelected = opt === userAnswer;
                      
                      return (
                        <div 
                          key={oidx}
                          className={`p-3 rounded-lg text-xs font-medium border ${
                            isOptionCorrect 
                              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' 
                              : isOptionUserSelected 
                                ? 'bg-red-500/10 border-red-500/30 text-red-300' 
                                : 'bg-white/5 border-white/5 text-gray-400'
                          }`}
                        >
                          <span className="mr-2 font-bold">{String.fromCharCode(65 + oidx)}.</span>
                          {opt}
                        </div>
                      );
                    })}
                  </div>

                  {/* Explanation block */}
                  <div className="bg-white/[0.02] border border-white/5 p-4 rounded-xl space-y-1">
                    <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wide">AI Explanation</span>
                    <p className="text-xs text-gray-300 leading-relaxed font-light">{q.explanation}</p>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      )}

    </div>
  );
}
