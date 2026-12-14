"use client";

import { useSyncExternalStore, type RefObject } from "react";
import { useInView } from "motion/react";

// Site-wide "pause motion" switch (WCAG 2.2.2): the footer toggle flips it,
// CSS loops stop via html[data-motion="paused"], and JS loops (tickers,
// counters, feeds) subscribe through useAmbientMotion().

const KEY = "nuvero_motion";
const listeners = new Set<() => void>();

function read(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.dataset.motion === "paused";
}

export function setMotionPaused(paused: boolean) {
  const root = document.documentElement;
  if (paused) root.dataset.motion = "paused";
  else delete root.dataset.motion;
  try {
    localStorage.setItem(KEY, paused ? "paused" : "on");
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useMotionPaused() {
  return useSyncExternalStore(subscribe, read, () => false);
}

const REDUCE = "(prefers-reduced-motion: reduce)";
function subscribeReduced(l: () => void) {
  const mq = window.matchMedia(REDUCE);
  mq.addEventListener("change", l);
  return () => mq.removeEventListener("change", l);
}

/**
 * prefers-reduced-motion that matches the server on the first render, then
 * updates. motion/react's own hook answers immediately on the client, so any
 * style derived from it is a hydration mismatch for reduced-motion visitors.
 */
export function useReducedMotion() {
  return useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCE).matches, () => false);
}

/** True when decorative, looping motion may run: no reduced-motion, not paused. */
export function useAmbientMotion() {
  const reduced = useReducedMotion();
  const paused = useMotionPaused();
  return !reduced && !paused;
}

/**
 * Ambient motion that also sleeps while offscreen — for intervals and infinite
 * loops (tickers, feeds, pulses). No work is scheduled for things nobody sees.
 */
export function useLiveMotion(ref: RefObject<Element | null>) {
  const ambient = useAmbientMotion();
  const inView = useInView(ref, { margin: "100px" });
  return ambient && inView;
}
