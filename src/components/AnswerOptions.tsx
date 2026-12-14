interface AnswerOptionsProps {
  options: string[];
  selectedAnswer: number | null;
  correctAnswer: number;
  onAnswerClick: (index: number) => void;
}

export function AnswerOptions({
  options,
  selectedAnswer,
  correctAnswer,
  onAnswerClick,
}: AnswerOptionsProps) {
  const answered = selectedAnswer !== null;

  return (
    <div role="group" aria-labelledby="question-heading" className="grid gap-2 sm:grid-cols-2 sm:gap-3">
      {options.map((option, index) => {
        const correct = answered && index === correctAnswer;
        const incorrect = index === selectedAnswer && !correct;
        const status = correct ? 'Correct answer' : incorrect ? 'Your answer' : null;
        const colors = correct
          ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950 dark:text-emerald-100'
          : incorrect
            ? 'border-red-600 bg-red-50 text-red-900 dark:border-red-500 dark:bg-red-950 dark:text-red-100'
            : 'border-gray-400 bg-white text-gray-900 enabled:hover:border-teal-700 enabled:hover:bg-teal-50 dark:border-gray-500 dark:bg-gray-800 dark:text-gray-100 dark:enabled:hover:border-teal-400 dark:enabled:hover:bg-gray-700';

        return (
          <button
            key={option}
            type="button"
            onClick={() => onAnswerClick(index)}
            disabled={answered}
            className={`quiz-focus flex min-h-14 min-w-0 flex-col items-start justify-center rounded-lg border px-4 py-3 text-left font-medium [overflow-wrap:anywhere] ${colors}`}
          >
            <span className={/^[/\d]/.test(option) ? 'font-mono tabular-nums' : undefined}>{option}</span>
            {status && <span className="mt-1 text-xs font-semibold">{status}</span>}
          </button>
        );
      })}
    </div>
  );
}
