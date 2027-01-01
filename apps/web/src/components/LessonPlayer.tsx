"use client";

import { useState } from "react";
import { evaluateExercise } from "@/lib/exercise-engine";
import type { ExerciseAnswer } from "@/lib/exercise-engine";
import type { Lesson, LessonExercise } from "@/lib/lesson-types";

const API_BASE = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");
const TOKEN_KEY = "lingura_access_token";

function hasCompleteAnswer(exercise: LessonExercise, answer: ExerciseAnswer): boolean {
  if (exercise.type === "matching") {
    return Array.isArray(answer) && answer.length === exercise.pairs.length && exercise.pairs.every((_, index) => Boolean(answer[index]));
  }
  if (exercise.type === "sentence_order") {
    return Array.isArray(answer) && answer.length === exercise.tokens.length;
  }
  return typeof answer === "string" && answer.trim().length > 0;
}

export function LessonPlayer({ lesson, courseId = "de-DE-a0" }: { lesson: Lesson; courseId?: string }) {
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [answer, setAnswer] = useState<ExerciseAnswer>("");
  const [checked, setChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [syncMessage, setSyncMessage] = useState("");
  const exercise = lesson.exercises[exerciseIndex];
  const result = exercise && checked ? evaluateExercise(exercise, answer) : null;
  const answerComplete = exercise ? hasCompleteAnswer(exercise, answer) : false;

  function checkAnswer() {
    if (!exercise || !answerComplete || checked) return;
    if (evaluateExercise(exercise, answer).correct) setCorrectCount((count) => count + 1);
    setChecked(true);
  }

  async function finishLesson() {
    setFinished(true);
    const token = window.localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setSyncMessage("Sign in from the home page to save this lesson and sync your progress across devices.");
      return;
    }
    if (!API_BASE) {
      setSyncMessage("Your lesson is complete, but account sync is not connected on this build yet.");
      return;
    }
    try {
      const headers = { "Content-Type": "application/json", Authorization: "Bearer " + token };
      const progressResponse = await fetch(API_BASE + "/api/v1/learners/me/progress/" + courseId, { headers });
      let completed: string[] = [];
      if (progressResponse.ok) {
        const saved = await progressResponse.json() as { completed_lesson_ids?: string[] };
        completed = saved.completed_lesson_ids ?? [];
      } else if (progressResponse.status !== 404) {
        throw new Error("Could not load your saved progress.");
      }
      const updated = [...new Set([...completed, lesson.id])];
      const [saveResponse, attemptResponse] = await Promise.all([
        fetch(API_BASE + "/api/v1/learners/me/progress/" + COURSE_ID, {
          method: "PUT", headers,
          body: JSON.stringify({ completed_lesson_ids: updated, last_lesson_id: lesson.id }),
        }),
        fetch(API_BASE + "/api/v1/learners/me/progress/" + courseId + "/attempts", {
          method: "POST", headers,
          body: JSON.stringify({ lesson_id: lesson.id, correct_count: correctCount, question_count: lesson.exercises.length }),
        }),
      ]);
      if (!saveResponse.ok || !attemptResponse.ok) throw new Error("Your lesson is complete, but we couldn't sync it. Please sign in again and retry.");
      setSyncMessage("Progress saved to your Lingura account.");
    } catch (error) {
      setSyncMessage(error instanceof Error ? error.message : "Progress could not be synced.");
    }
  }

  function nextExercise() {
    if (exerciseIndex + 1 >= lesson.exercises.length) {
      void finishLesson();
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
    setSyncMessage("");
  }

  const progress = finished ? 100 : ((exerciseIndex + (checked ? 1 : 0)) / Math.max(lesson.exercises.length, 1)) * 100;

  return (
    <section className="lesson-player" aria-label="Interactive lesson practice">
      <div className="lesson-progress-row">
        <span>YOUR PRACTICE</span>
        <span>{finished ? lesson.exercises.length : exerciseIndex + 1} / {lesson.exercises.length}</span>
      </div>
      <div className="lesson-progress"><span style={{ width: progress + "%" }} /></div>

      {finished ? (
        <div className="lesson-finished" aria-live="polite">
          <div className="lesson-finished-mark">✓</div>
          <p className="eyebrow">LESSON PRACTICE COMPLETE</p>
          <h2>Nice work!</h2>
          <p>You answered {correctCount} out of {lesson.exercises.length} exercises correctly on your first check.</p>
          {syncMessage && <p className="lesson-sync-message" role="status">{syncMessage}</p>}
          <button className="lesson-primary" onClick={restart}>Practise again</button>
        </div>
      ) : exercise ? (
        <div className="exercise-panel">
          <p className="eyebrow">EXERCISE {exerciseIndex + 1}</p>
          <h2>{exercise.prompt}</h2>

          {exercise.type === "multiple_choice" && (
            <div className="exercise-options">
              {exercise.options.map((option) => (
                <button className={answer === option.id ? "exercise-option selected" : "exercise-option"} key={option.id} type="button" disabled={checked} aria-pressed={answer === option.id} onClick={() => setAnswer(option.id)}>
                  <span>{option.id.toUpperCase()}</span>{option.label}
                </button>
              ))}
            </div>
          )}

          {exercise.type === "text_entry" && (
            <label className="exercise-entry">
              <span>Your answer</span>
              <input value={typeof answer === "string" ? answer : ""} onChange={(event) => setAnswer(event.target.value)} placeholder={exercise.placeholder ?? "Type your answer"} disabled={checked} onKeyDown={(event) => { if (event.key === "Enter" && answerComplete && !checked) checkAnswer(); }} />
            </label>
          )}

          {exercise.type === "matching" && (
            <div className="matching-list">
              {exercise.pairs.map((pair, index) => (
                <label className="matching-row" key={pair.id}>
                  <strong>{pair.left}</strong>
                  <select aria-label={"Meaning for " + pair.left} value={Array.isArray(answer) ? answer[index] ?? "" : ""} disabled={checked} onChange={(event) => { const next = Array.isArray(answer) ? [...answer] : []; next[index] = event.target.value; setAnswer(next); }}>
                    <option value="">Choose meaning…</option>
                    {exercise.pairs.map((option) => <option key={option.id} value={option.id}>{option.right}</option>)}
                  </select>
                </label>
              ))}
            </div>
          )}

          {exercise.type === "sentence_order" && (
            <div className="sentence-builder">
              <p className="sentence-helper">Tap the words in the correct order. Tap a selected word to remove it.</p>
              <div className="sentence-answer" aria-label="Your sentence">
                {Array.isArray(answer) && answer.map((tokenId, index) => {
                  const token = exercise.tokens.find((item) => item.id === tokenId);
                  return token ? <button key={tokenId + "-" + index} type="button" disabled={checked} onClick={() => setAnswer((current) => Array.isArray(current) ? current.filter((id) => id !== tokenId) : [])}>{token.text} ×</button> : null;
                })}
                {(!Array.isArray(answer) || answer.length === 0) && <span>Build your sentence here</span>}
              </div>
              <div className="sentence-tokens">
                {exercise.tokens.filter((token) => !Array.isArray(answer) || !answer.includes(token.id)).map((token) => (
                  <button key={token.id} type="button" disabled={checked} onClick={() => setAnswer((current) => Array.isArray(current) ? [...current, token.id] : [token.id])}>{token.text}</button>
                ))}
              </div>
            </div>
          )}

          {result && <div className="exercise-feedback" role="status"><strong>{result.correct ? "Correct!" : "Not quite yet."}</strong><p>{result.explanation}</p></div>}

          <div className="exercise-actions">
            {!checked ? <button className="lesson-primary" onClick={checkAnswer} disabled={!answerComplete}>Check answer</button> : <button className="lesson-primary" onClick={nextExercise}>{exerciseIndex + 1 === lesson.exercises.length ? "Finish lesson" : "Next exercise"}</button>}
          </div>
        </div>
      ) : null}
    </section>
  );
}
