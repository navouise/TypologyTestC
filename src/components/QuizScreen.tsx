/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ArrowLeft, ArrowRight, Sun, Moon, Sparkles } from 'lucide-react';
import { Question, UserAnswer } from '../types';

interface QuizScreenProps {
  questions: Question[];
  currentQuestionIndex: number;
  answers: UserAnswer[];
  onSelectOption: (optionIndex: number) => void;
  onPrev: () => void;
  onSkip: () => void;
  theme: 'light' | 'dark';
  setTheme: (t: 'light' | 'dark') => void;
}

export default function QuizScreen({
  questions,
  currentQuestionIndex,
  answers,
  onSelectOption,
  onPrev,
  onSkip,
  theme,
  setTheme
}: QuizScreenProps) {
  const [selectedTempIndex, setSelectedTempIndex] = useState<number | null>(null);

  const question = questions[currentQuestionIndex];
  if (!question) return null;

  // Find if user previously answered this question
  const existingAnswer = answers.find(a => a.questionId === question.id);
  const selectedIndex = existingAnswer ? existingAnswer.selectedOptionIndex : -1;

  // Calculate percentage progress
  const progressRatio = currentQuestionIndex / questions.length;
  const progressPercent = Math.round(progressRatio * 100);

  // Number of actually answered questions
  const answeredCount = answers.filter(a => a.selectedOptionIndex >= 0).length;

  const handleSelect = (idx: number) => {
    setSelectedTempIndex(idx);
    // Add small delay for nice click feedback before jumping
    setTimeout(() => {
      onSelectOption(idx);
      setSelectedTempIndex(null);
    }, 250);
  };

  return (
    <div className="min-h-screen px-4 py-8 md:py-12 flex flex-col justify-between transition-colors duration-300 bg-gray-50 dark:bg-gray-950">
      
      {/* Top Bar navigation and counters */}
      <div className="w-full max-w-3xl mx-auto flex justify-between items-center mb-6">
        <div className="flex flex-col">
          <span className="text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400">
            METRIK KUALITATIF TIPOLOGI
          </span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-sans font-semibold text-gray-700 dark:text-gray-300">
              Pertanyaan {currentQuestionIndex + 1} dari {questions.length}
            </span>
            {answeredCount > 0 && (
              <span className="text-xs font-sans px-2 py-0.5 rounded-md bg-gray-200/60 dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                {answeredCount} Terjawab
              </span>
            )}
          </div>
        </div>

        <button
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className="p-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
          aria-label="Ganti Tema"
        >
          {theme === 'light' ? <Moon className="w-5.5 h-5.5" /> : <Sun className="w-5.5 h-5.5" />}
        </button>
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-3xl mx-auto bg-gray-200/70 dark:bg-gray-850 h-2.5 rounded-full mb-8 overflow-hidden">
        <div 
          className="bg-emerald-600 dark:bg-emerald-500 h-full rounded-full transition-all duration-300"
          style={{ width: `${Math.max(3, progressPercent)}%` }}
        />
      </div>

      {/* Primary Question Statement Card */}
      <div className="w-full max-w-3xl mx-auto grow flex items-center justify-center mb-8">
        <div id="question-card" className="w-full rounded-2xl p-6 md:p-10 border bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 shadow-sm transition-all duration-300">
          
          {/* Context indicator */}
          <div className="flex items-center gap-1.5 mb-5">
            <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="text-xs font-mono font-medium tracking-wide text-gray-400 dark:text-gray-400">
              ADECAN: {(question.contextType || 'Umum').toUpperCase()} • TEKANAN: {(question.pressureType || 'Netral').toUpperCase()}
            </span>
          </div>

          {/* Core Question Text */}
          <h2 className="text-xl md:text-2xl font-sans font-semibold leading-relaxed mb-8 text-gray-900 dark:text-gray-50">
            {question.text}
          </h2>

          {/* Mandated behavioral warning block under each question */}
          <div className="p-3.5 rounded-lg border border-gray-100 dark:border-gray-800 bg-amber-50/50 dark:bg-amber-950/10 mb-8 text-center">
            <p className="text-xs font-sans font-medium text-amber-800 dark:text-amber-400">
              {question.reminder || "Pilih yang paling sering terjadi, bukan yang paling indah."}
            </p>
          </div>

          {/* Vertically loaded options list */}
          <div className="space-y-4">
            {question.options.map((opt, oIdx) => {
              const isSelected = selectedIndex === oIdx || selectedTempIndex === oIdx;
              return (
                <button
                  key={oIdx}
                  id={`option-${oIdx}`}
                  onClick={() => handleSelect(oIdx)}
                  className={`w-full text-left p-5 rounded-xl border font-sans text-sm font-medium leading-relaxed transition-all active:scale-[0.99] flex items-center justify-between gap-4 cursor-pointer min-h-[72px] ${
                    isSelected
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 dark:border-emerald-500 text-emerald-900 dark:text-emerald-300 ring-2 ring-emerald-500/20'
                      : 'bg-gray-50/50 dark:bg-gray-800/40 hover:bg-white dark:hover:bg-gray-850 border-gray-200/70 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 text-gray-700 dark:text-gray-300 shadow-sm'
                  }`}
                >
                  <span className="grow">{opt.text}</span>
                  
                  {/* Option Choice Radio Indicator */}
                  <div className={`w-5 h-5 rounded-full shrink-0 border flex items-center justify-center transition-all ${
                    isSelected 
                      ? 'border-emerald-500 bg-emerald-500 text-white' 
                      : 'border-gray-300 dark:border-gray-600'
                  }`}>
                    {isSelected && (
                      <div className="w-2 h-2 rounded-full bg-white" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

        </div>
      </div>

      {/* Bottom Nav: Back, Skip */}
      <div className="w-full max-w-3xl mx-auto flex justify-between gap-4">
        <button
          onClick={onPrev}
          disabled={currentQuestionIndex === 0}
          className={`px-5 py-3 rounded-xl font-sans font-semibold text-sm flex items-center gap-2 border transition ${
            currentQuestionIndex === 0
              ? 'border-gray-200 dark:border-gray-800 text-gray-300 dark:text-gray-700 bg-gray-100/50 dark:bg-gray-900/50 cursor-not-allowed'
              : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer active:scale-95'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali
        </button>

        <button
          onClick={onSkip}
          className="px-5 py-3 rounded-xl font-sans font-semibold text-sm flex items-center gap-2 border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer active:scale-95"
        >
          Lewati
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
