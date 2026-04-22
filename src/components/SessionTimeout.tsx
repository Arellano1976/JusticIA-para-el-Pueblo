"use client";

import { useEffect, useCallback, useRef } from "react";

const TIMEOUT_MS = 5 * 60 * 1000; // 5 minutes of inactivity

export function SessionTimeout() {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasSessionRef = useRef(false);

  const handleLogout = useCallback(async () => {
    if (!hasSessionRef.current) return;

    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // ignore
    }
    // Hard reload to clear all state
    window.location.href = "/auth/login?expired=1";
  }, []);

  const resetTimer = useCallback(() => {
    if (!hasSessionRef.current) return;

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(handleLogout, TIMEOUT_MS);
  }, [handleLogout]);

  useEffect(() => {
    // Check if user has an active session before starting timer
    async function checkSession() {
      try {
        const res = await fetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          hasSessionRef.current = !!data.usuario;
          if (hasSessionRef.current) {
            resetTimer();
          }
        }
      } catch {
        hasSessionRef.current = false;
      }
    }
    checkSession();

    const events = ["mousedown", "keydown", "scroll", "touchstart", "mousemove"];

    events.forEach((event) => {
      window.addEventListener(event, resetTimer, { passive: true });
    });

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      events.forEach((event) => {
        window.removeEventListener(event, resetTimer);
      });
    };
  }, [resetTimer]);

  return null;
}
