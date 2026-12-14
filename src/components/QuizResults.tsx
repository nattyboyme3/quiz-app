import { useEffect, useRef } from 'react';

interface QuizResultsProps {
  score: number;
  total: number;
  questionsAnswered: number;
  strikes: number;
  onRetry: () => void;
}

export function QuizResults({ score, total, questionsAnswered, strikes, onRetry }: QuizResultsProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  const correct = questionsAnswered - strikes;

  useEffect(() => {
    heading.current?.focus();
  }, []);

  return (
    <section className="mx-auto max-w-3xl px-4 py-8 sm:py-12" aria-labelledby="results-heading">
      <h2 id="results-heading" ref={heading} tabIndex={-1} className="text-2xl font-bold tracking-tight sm:text-3xl">
        {questionsAnswered === total ? 'Quiz complete' : 'Strike limit reached'}
      </h2>
      <p className="mt-2 text-gray-700 dark:text-gray-300">
        You answered {questionsAnswered} of {total} questions.
      </p>

      <dl className="my-6 grid grid-cols-2 gap-4 rounded-lg border border-gray-300 bg-white p-4 dark:border-gray-600 dark:bg-gray-800 sm:p-6">
        <div>
          <dt className="text-sm text-gray-700 dark:text-gray-300">Total points</dt>
          <dd className="text-3xl font-bold tabular-nums">{score}</dd>
        </div>
        <div>
          <dt className="text-sm text-gray-700 dark:text-gray-300">Correct answers</dt>
          <dd className="text-3xl font-bold tabular-nums">{correct} / {questionsAnswered}</dd>
        </div>
      </dl>

      <button type="button" onClick={onRetry} className="quiz-action w-full sm:w-auto">
        Try again
      </button>
    </section>
  );
}
