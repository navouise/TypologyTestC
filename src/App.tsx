/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import StartScreen from './components/StartScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import { QUESTIONS } from './questions';
import { UserAnswer, TestResult } from './types';
import { calculateResults } from './scoring/calculateResults';

export default function App() {
  const [screen, setScreen] = useState<'start' | 'quiz' | 'result'>('start');
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark'); // elegant slate dark is default
  const [calculatedResult, setCalculatedResult] = useState<TestResult | null>(null);

  // Sync theme with document element classes for full-page dark mode
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Load state from localStorage on startup for recovery
  useEffect(() => {
    const savedAnswers = localStorage.getItem('tes_mendalam_answers');
    const savedIdx = localStorage.getItem('tes_mendalam_index');
    const savedScreen = localStorage.getItem('tes_mendalam_screen');
    const savedTheme = localStorage.getItem('tes_mendalam_theme');

    if (savedAnswers) {
      try {
        setAnswers(JSON.parse(savedAnswers));
      } catch (e) {
        // ignore
      }
    }
    if (savedIdx) {
      setCurrentIdx(parseInt(savedIdx, 10));
    }
    if (savedScreen) {
      const scr = savedScreen as 'start' | 'quiz' | 'result';
      if (['start', 'quiz', 'result'].includes(scr)) {
        setScreen(scr);
      }
    }
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme);
    }
  }, []);

  // Save changes to localStorage
  const saveState = (newAnswers: UserAnswer[], newIdx: number, newScreen: 'start' | 'quiz' | 'result') => {
    localStorage.setItem('tes_mendalam_answers', JSON.stringify(newAnswers));
    localStorage.setItem('tes_mendalam_index', newIdx.toString());
    localStorage.setItem('tes_mendalam_screen', newScreen);
  };

  const handleStart = () => {
    // Reset or load
    const newAnswers: UserAnswer[] = [];
    setAnswers(newAnswers);
    setCurrentIdx(0);
    setScreen('quiz');
    saveState(newAnswers, 0, 'quiz');
  };

  const handleSelectOption = (optionIndex: number) => {
    const qId = QUESTIONS[currentIdx].id;
    let newAnswers = [...answers];
    const prevAnsIdx = newAnswers.findIndex(a => a.questionId === qId);

    if (prevAnsIdx >= 0) {
      newAnswers[prevAnsIdx].selectedOptionIndex = optionIndex;
    } else {
      newAnswers.push({ questionId: qId, selectedOptionIndex: optionIndex });
    }

    setAnswers(newAnswers);

    // Turn next index logic
    if (currentIdx < QUESTIONS.length - 1) {
      const nextIdx = currentIdx + 1;
      setCurrentIdx(nextIdx);
      saveState(newAnswers, nextIdx, 'quiz');
    } else {
      // Completed last question! Trigger calculation
      const res = calculateResults(newAnswers);
      if (res) {
        setCalculatedResult(res);
        setScreen('result');
        saveState(newAnswers, currentIdx, 'result');
      }
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      const prevIdx = currentIdx - 1;
      setCurrentIdx(prevIdx);
      saveState(answers, prevIdx, 'quiz');
    }
  };

  const handleSkip = () => {
    // Save answer as skipped (-1)
    const qId = QUESTIONS[currentIdx].id;
    let newAnswers = [...answers];
    const prevAnsIdx = newAnswers.findIndex(a => a.questionId === qId);

    if (prevAnsIdx >= 0) {
      newAnswers[prevAnsIdx].selectedOptionIndex = -1; // skipped
    } else {
      newAnswers.push({ questionId: qId, selectedOptionIndex: -1 });
    }

    setAnswers(newAnswers);

    // Go next
    if (currentIdx < QUESTIONS.length - 1) {
      const nextIdx = currentIdx + 1;
      setCurrentIdx(nextIdx);
      saveState(newAnswers, nextIdx, 'quiz');
    } else {
      // Completed last question
      const res = calculateResults(newAnswers);
      if (res) {
        setCalculatedResult(res);
        setScreen('result');
        saveState(newAnswers, currentIdx, 'result');
      }
    }
  };

  const handleRestart = () => {
    localStorage.removeItem('tes_mendalam_answers');
    localStorage.removeItem('tes_mendalam_index');
    localStorage.removeItem('tes_mendalam_screen');
    setAnswers([]);
    setCurrentIdx(0);
    setCalculatedResult(null);
    setScreen('start');
  };

  const handleThemeChange = (t: 'light' | 'dark') => {
    setTheme(t);
    localStorage.setItem('tes_mendalam_theme', t);
  };

  // Safe calculated result recovery during page reload
  useEffect(() => {
    if (screen === 'result' && answers.length > 0 && !calculatedResult) {
      const res = calculateResults(answers);
      if (res) {
        setCalculatedResult(res);
      }
    }
  }, [screen, answers, calculatedResult]);

  return (
    <div className="min-h-screen font-sans bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      
      {screen === 'start' && (
        <StartScreen 
          onStart={handleStart} 
          theme={theme} 
          setTheme={handleThemeChange} 
        />
      )}

      {screen === 'quiz' && (
        <QuizScreen
          questions={QUESTIONS}
          currentQuestionIndex={currentIdx}
          answers={answers}
          onSelectOption={handleSelectOption}
          onPrev={handlePrev}
          onSkip={handleSkip}
          theme={theme}
          setTheme={handleThemeChange}
        />
      )}

      {screen === 'result' && calculatedResult && (
        <ResultScreen 
          result={calculatedResult} 
          onRestart={handleRestart} 
        />
      )}

    </div>
  );
}
