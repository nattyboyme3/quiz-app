import { useEffect, useRef, useState } from 'react';
import { Question } from '../types/quiz';
import { AnswerOptions } from './AnswerOptions';
import { AnswerFeedback, QuestionExplanation } from '../utils/questionExplanations';

interface QuizQuestionProps {
  question: Question;
  onAnswer: (answer: number) => void;
  focusQuestion: boolean;
  finishesOnCorrect: boolean;
  finishesOnIncorrect: boolean;
}

export function QuizQuestion({
  question,
  onAnswer,
  focusQuestion,
  finishesOnCorrect,
  finishesOnIncorrect,
}: QuizQuestionProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const questionHeading = useRef<HTMLHeadingElement>(null);
  const feedbackHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (selectedAnswer !== null) {
      feedbackHeading.current?.focus();
    } else if (focusQuestion) {
      questionHeading.current?.focus();
    }
  }, [focusQuestion, selectedAnswer]);

  const isCorrect = selectedAnswer === question.correctAnswer;
  const showResults = isCorrect ? finishesOnCorrect : finishesOnIncorrect;

  return (
    <div>
      <h2
        id="question-heading"
        ref={questionHeading}
        tabIndex={-1}
        className="mb-5 text-xl font-semibold leading-snug tracking-tight text-gray-900 dark:text-white sm:mb-7 sm:text-2xl"
      >
        {question.text}
      </h2>
      <AnswerOptions
        options={question.options}
        selectedAnswer={selectedAnswer}
        correctAnswer={question.correctAnswer}
        onAnswerClick={setSelectedAnswer}
      />
      {selectedAnswer !== null && (
        <section aria-labelledby="answer-feedback" className="mt-5 space-y-4 sm:mt-7">
          <AnswerFeedback
            headingRef={feedbackHeading}
            isCorrect={isCorrect}
            correctAnswer={question.options[question.correctAnswer]}
          />
          <button
            type="button"
            onClick={() => onAnswer(selectedAnswer)}
            className="quiz-action w-full sm:w-auto"
          >
            {showResults ? 'View results' : 'Next question'}
          </button>
          {!isCorrect && <QuestionExplanation questionType={question.questionType} />}
        </section>
      )}
    </div>
  );
}
