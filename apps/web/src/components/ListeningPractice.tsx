"use client";

import { useState } from "react";
import { SpeakButton } from "@/components/SpeakButton";
import { buildListeningQuestions } from "@/lib/listening-practice";
import type { ListeningDialogueLine } from "@/lib/listening-practice";

const API_BASE = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");
const TOKEN_KEY = "lingura_access_token";

export function ListeningPractice({ dialogue, lessonId, courseId = "de-DE-a0" }: { dialogue: ListeningDialogueLine[]; lessonId: string; courseId?: string }) {
  const questions = buildListeningQuestions(dialogue);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [checked, setChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [syncMessage, setSyncMessage] = useState("");
  const question = questions[questionIndex];
  const isCorrect = checked && selectedOption === question?.correctOptionId;

  function checkAnswer() {
    if (!question || !selectedOption || checked) return;
    if (selectedOption === question.correctOptionId) setCorrectCount((count) => count + 1);
    setChecked(true);
  }

  async function saveListeningAttempt() {
    const token = window.localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setSyncMessage("Sign in to save this listening result to your account.");
      return;
    }
    if (!API_BASE) {
      setSyncMessage("Your result is complete, but account sync is not connected on this build yet.");
      return;
    }
    try {
      const response = await fetch(API_BASE + "/api/v1/learners/me/progress/" + courseId + "/attempts", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
        body: JSON.stringify({ lesson_id: lessonId, correct_count: correctCount, question_count: questions.length }),
      });
      if (!response.ok) throw new Error("Your listening result could not be synced. Please sign in again and retry.");
      setSyncMessage("Listening result saved to your Lingura account.");
    } catch (error) {
      setSyncMessage(error instanceof Error ? error.message : "Listening result could not be synced.");
    }
  }

  function nextQuestion() {
    if (questionIndex + 1 >= questions.length) {
      setFinished(true);
      void saveListeningAttempt();
      return;
    }
    setQuestionIndex((index) => index + 1);
    setSelectedOption("");
    setChecked(false);
  }

  function restart() {
    setQuestionIndex(0);
    setSelectedOption("");
    setChecked(false);
    setCorrectCount(0);
    setFinished(false);
    setSyncMessage("");
  }

  if (!questions.length || !question) return null;

  return (
    <section className="listening-practice" aria-label="German listening comprehension">
      <div className="listening-heading">
        <div>
          <p className="eyebrow">LISTENING · {finished ? questions.length : questionIndex + 1} / {questions.length}</p>
          <h2>Listen and understand</h2>
        </div>
        {!finished && <span className="listening-speaker">{question.line.speaker} is speaking</span>}
      </div>

      {finished ? (
        <div className="listening-finished" aria-live="polite">
          <strong>{correctCount} / {questions.length} correct</strong>
          <p>{correctCount === questions.length ? "Excellent listening!" : "Good practice. Listen again and try to improve your score."}</p>
          {syncMessage && <p className="listening-sync-message" role="status">{syncMessage}</p>}
          <button className="lesson-primary" type="button" onClick={restart}>Listen again</button>
        </div>
      ) : (
        <>
          <p className="listening-instruction">Play the German line, then choose the English meaning. You can listen more than once.</p>
          <div className="listening-audio">
            <span>German audio</span>
            <SpeakButton text={question.line.german} />
          </div>
          <div className="listening-options">
            {question.options.map((option) => {
              const correct = checked && option.id === question.correctOptionId;
              const incorrect = checked && option.id === selectedOption && !correct;
              const className = [
                "listening-option",
                selectedOption === option.id ? "selected" : "",
                correct ? "correct" : "",
                incorrect ? "incorrect" : "",
              ].filter(Boolean).join(" ");
              return (
                <button
                  className={className}
                  key={option.id}
                  type="button"
                  disabled={checked}
                  aria-pressed={selectedOption === option.id}
                  onClick={() => setSelectedOption(option.id)}
                >
                  <span>{String.fromCharCode(65 + Number(option.id))}</span>
                  {option.label}
                </button>
              );
            })}
          </div>
          {checked && (
            <div className={isCorrect ? "listening-feedback correct" : "listening-feedback"} role="status">
              <strong>{isCorrect ? "Correct!" : "Listen and learn"}</strong>
              <p>{question.line.german}</p>
              <p>{question.line.english}</p>
            </div>
          )}
          <div className="listening-actions">
            {!checked ? (
              <button className="lesson-primary" type="button" disabled={!selectedOption} onClick={checkAnswer}>Check meaning</button>
            ) : (
              <button className="lesson-primary" type="button" onClick={nextQuestion}>
                {questionIndex + 1 === questions.length ? "See my result" : "Next line"}
              </button>
            )}
          </div>
        </>
      )}
      <p className="listening-disclaimer">Audio uses a German voice installed on your device. Voice quality and availability vary by browser and operating system.</p>
    </section>
  );
}
