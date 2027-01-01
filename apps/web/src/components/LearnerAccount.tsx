"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";

type Learner = { id: string; email: string; display_name: string };
type Progress = { completed_lesson_ids: string[]; last_lesson_id: string | null };
const API_BASE = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");
const TOKEN_KEY = "lingura_access_token";
const COURSE_ID = "de-DE-a0";

async function request<T>(path: string, token?: string, init?: RequestInit): Promise<T> {
  const response = await fetch(API_BASE + path, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: "Bearer " + token } : {}),
      ...init?.headers,
    },
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.detail ?? "Something went wrong. Please try again.");
  return body as T;
}

export function LearnerAccount() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"login" | "register">("register");
  const [learner, setLearner] = useState<Learner | null>(null);
  const [progress, setProgress] = useState<Progress | null>(null);
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const loadLearner = useCallback(async (token: string) => {
    const current = await request<Learner>("/api/v1/auth/me", token);
    setLearner(current);
    try {
      const saved = await request<Progress>("/api/v1/learners/me/progress/" + COURSE_ID, token);
      setProgress(saved);
    } catch {
      setProgress({ completed_lesson_ids: [], last_lesson_id: null });
    }
  }, []);

  useEffect(() => {
    const token = window.localStorage.getItem(TOKEN_KEY);
    if (!token || !API_BASE) return;
    loadLearner(token).catch(() => {
      window.localStorage.removeItem(TOKEN_KEY);
      setLearner(null);
    });
  }, [loadLearner]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!API_BASE) {
      setMessage("Account services are not connected yet. Please try again after the Lingura API is deployed.");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      const result = await request<{ access_token: string; learner: Learner }>(
        mode === "register" ? "/api/v1/auth/register" : "/api/v1/auth/login",
        undefined,
        {
          method: "POST",
          body: JSON.stringify(mode === "register"
            ? { email, display_name: displayName, password }
            : { email, password }),
        },
      );
      window.localStorage.setItem(TOKEN_KEY, result.access_token);
      setLearner(result.learner);
      setPassword("");
      await loadLearner(result.access_token);
      setMessage("You're signed in. Your learning progress can now sync to your account.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to sign in.");
    } finally {
      setBusy(false);
    }
  }

  function signOut() {
    window.localStorage.removeItem(TOKEN_KEY);
    setLearner(null);
    setProgress(null);
    setMessage("You have signed out. Your saved server progress remains in your account.");
  }

  return (
    <div className="account-wrap">
      <button className="account-trigger" type="button" onClick={() => setOpen((value) => !value)}>
        <span>{learner ? learner.display_name.slice(0, 1).toUpperCase() : "M"}</span>
        {learner ? "My account" : "Sign in"}
      </button>
      {open && (
        <section className="account-panel" aria-label="Learner account">
          <div className="account-panel-heading">
            <div><p className="eyebrow">YOUR LINGURA ACCOUNT</p><h2>{learner ? "Welcome, " + learner.display_name : "Keep your progress."}</h2></div>
            <button type="button" className="account-close" onClick={() => setOpen(false)} aria-label="Close account panel">×</button>
          </div>
          {learner ? (
            <>
              <p className="account-email">{learner.email}</p>
              <div className="account-progress">
                <strong>{progress?.completed_lesson_ids.length ?? 0}</strong>
                <span>A0 lessons completed and saved</span>
              </div>
              <p className="account-note">Your progress is linked to this account and can be restored when you sign in again.</p>
              <button type="button" className="lesson-primary account-submit" onClick={signOut}>Sign out</button>
            </>
          ) : (
            <form className="account-form" onSubmit={submit}>
              <div className="account-tabs">
                <button type="button" className={mode === "register" ? "selected" : ""} onClick={() => { setMode("register"); setMessage(""); }}>Create account</button>
                <button type="button" className={mode === "login" ? "selected" : ""} onClick={() => { setMode("login"); setMessage(""); }}>Sign in</button>
              </div>
              {mode === "register" && <label>Your name<input value={displayName} onChange={(event) => setDisplayName(event.target.value)} autoComplete="name" required maxLength={80} /></label>}
              <label>Email address<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required maxLength={320} /></label>
              <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={mode === "register" ? "new-password" : "current-password"} required minLength={mode === "register" ? 8 : 1} maxLength={128} /></label>
              <button className="lesson-primary account-submit" type="submit" disabled={busy}>{busy ? "Please wait…" : mode === "register" ? "Create my account" : "Sign in"}</button>
              <p className="account-note">Your password is sent securely to the configured Lingura API and stored only as a password hash. Never reuse a password from another service.</p>
            </form>
          )}
          {message && <p className="account-message" role="status">{message}</p>}
          {!API_BASE && <p className="account-warning">Account sync is waiting for the backend URL to be configured at build time.</p>}
        </section>
      )}
    </div>
  );
}
