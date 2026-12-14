import React, { useState, useEffect } from 'react';
import { QuizProvider } from './context/QuizContext';
import { Quiz } from './components/Quiz';

export function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const stored = localStorage.getItem('darkMode');
    if (stored !== null) return stored === 'true';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', String(isDarkMode));
  }, [isDarkMode]);

  return (
    <QuizProvider>
      <div className="min-h-screen bg-stone-50 text-gray-900 dark:bg-gray-900 dark:text-white">
        <header className="border-b border-stone-200 bg-white dark:border-gray-700 dark:bg-gray-800">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-2 sm:py-3">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-gray-900 dark:text-white">IP Subnetting Quiz</h1>
            <button
              type="button"
              onClick={() => setIsDarkMode(mode => !mode)}
              aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-11 h-11 flex items-center justify-center flex-shrink-0 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600 quiz-focus"
            >
              {isDarkMode ? '🌞' : '🌙'}
            </button>
          </div>
        </header>
        <main>
          <Quiz />
        </main>
      </div>
    </QuizProvider>
  );
}
