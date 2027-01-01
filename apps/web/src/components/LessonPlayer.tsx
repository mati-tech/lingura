"use client";

import { useState } from "react";
import { evaluateExercise } from "@/lib/exercise-engine";
import type { Lesson } from "@/lib/lesson-types";

export function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const exercise = lesson.exercises[exerciseIndex];

  function checkAnswer() {
    if (!exercise || !answer.trim() || checked) return;
    const result = evaluateExercise(exercise, answer);
    if (result.correct) setCorrectCount((count) => count + 1);
    setChecked(true);
  }

  function nextExercise() {
    if (exerciseIndex + 1 >= lesson.exercises.length) {
      setFinished(true);
      return;
    }
    setExerciseIndex((index) => index + 1);
    setAnswer("");
    setChecked(false);
  }

  function restart() {
    setExerciseIndex(0);
    setAnswer("");
    setChecked(false);
    setCorrectCount(0);
    setFinished(false);
  }

  const progress = finished ? 100 : ((exerciseIndex + (checked ? 1 : 0)) / lesson.exercises.length) * 100;

  return (
    <section className="lesson-player" aria-label="Interactive lesson practice">
      <div className="lesson-progress-row">
        <span>YOUR PRACTICE</span>
        <span>{finished ? lesson.exercises.length : exerciseIndex + 1} / {lesson.exercises.length}</span>
      </div>
      <div className="lesson-progress"><span style={{ width: `${progress}%` }} /></div>

      {finished ? (
        <div className="lesson-finished" aria-live="polite">
          <div className="lesson-finished-mark">✓</div>
          <p className="eyebrow">LESSON PRACTICE COMPLETE</p>
          <h2>Nice work!</h2>
          <p>You answered {correctCount} out of {lesson.exercises.length} exercises correctly on your first check.</p>
          <button className="lesson-primary" onClick={restart}>Practise again</button>
        </div>
      ) : exercise ? (
        <div className="exercise-panel">
          <p className="eyebrow">EXERCISE {exerciseIndex + 1}</p>
          <h2>{exercise.prompt}</h2>

          {exercise.type === "multiple_choice" ? (
            <div className="exercise-options">
              {exercise.options.map((option) => (
                <button
                  className={answer === option.id ? "exercise-option selected" : "exercise-option"}
                  key={option.id}
                  type="button"
                  disabled={checked}
                  aria-pressed={answer === option.id}
                  onClick={() => setAnswer(option.id)}
                >
                  <span>{option.id.toUpperCase()}</span>{option.label}
                </button>
              ))}
            </div>
          ) : (
            <label className="exercise-entry">
              <span>Your answer</span>
              <input
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                placeholder={exercise.placeholder ?? "Type your answer"}
                disabled={checked}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !checked && answer.trim()) checkAnswer();
                }}
              />
            </label>
          )}

          {checked && (
            <div className="exercise-feedback" role="status">
              <strong>{evaluateExercise(exercise, answer).correct ? "Correct!" : "Not quite yet."}</strong>
              <p>{exercise.explanation}</p>
            </div>
          )}

          <div className="exercise-actions">
            {!checked ? (
              <button className="lesson-primary" onClick={checkAnswer} disabled={!answer.trim()}>
                Check answer
              </button>
            ) : (
              <button className="lesson-primary" onClick={nextExercise}>
                {exerciseIndex + 1 === lesson.exercises.length ? "Finish lesson" : "Next exercise"}
              </button>
            )}
          </div>
        </div>
      ) : null}
    </section>
  );
}
