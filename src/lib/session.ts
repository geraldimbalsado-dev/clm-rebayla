"use client";

import { v4 as uuidv4 } from "uuid";

const SESSION_KEY = "clm_session_id";

/** Get or create a persistent browser session ID for funnel tracking. */
export function getSessionId(): string {
  if (typeof window === "undefined") return "ssr";
  let id = sessionStorage.getItem(SESSION_KEY);
  if (!id) {
    id = uuidv4();
    sessionStorage.setItem(SESSION_KEY, id);
  }
  return id;
}
