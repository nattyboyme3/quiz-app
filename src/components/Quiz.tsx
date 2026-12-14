import { useState } from 'react';
import { MAX_STRIKES, useQuiz } from '../context/QuizContext';
import { QuizQuestion } from './QuizQuestion';
import { QuizResults } from './QuizResults';
import { ProgressBar } from './ProgressBar';

export function Quiz() {
  const { state, submitAnswer, resetQuiz } = useQuiz();
  const [hasRetried, setHasRetried] = useState(false);
  const total = state.questions.length;

  if (state.isGameOver) {
    return (
      <QuizResults
        score={state.score}
        total={total}
        questionsAnswered={state.answers.length}
        strikes={state.strikes}
        onRetry={() => {
          setHasRetried(true);
          resetQuiz();
        }}
      />
    );
  }

  const question = state.questions[state.currentQuestionIndex];
  const isLastQuestion = state.currentQuestionIndex === total - 1;
  const strikesLeft = MAX_STRIKES - state.strikes;

  return (
    <div className="mx-auto max-w-3xl px-4 py-5 sm:py-8">
      <div className="mb-2 flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm font-medium tabular-nums text-gray-700 dark:text-gray-300">
        <p>Question {state.currentQuestionIndex + 1} of {total}</p>
        <p>{state.score} pts total</p>
      </div>
      <ProgressBar current={state.answers.length} total={total} />
      <div className="mb-6 flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm text-gray-700 dark:text-gray-300 sm:mb-8">
        <p>{strikesLeft} {strikesLeft === 1 ? 'strike' : 'strikes'} left</p>
        <p>{question.points} pts this question</p>
      </div>

      <QuizQuestion
        key={state.currentQuestionIndex}
        question={question}
        onAnswer={submitAnswer}
        focusQuestion={hasRetried || state.currentQuestionIndex > 0}
        finishesOnCorrect={isLastQuestion}
        finishesOnIncorrect={isLastQuestion || strikesLeft === 1}
      />
    </div>
  );
}
