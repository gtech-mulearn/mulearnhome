"use client";

import { useSyncExternalStore } from "react";
import type { Counts } from "../types/stats.types";

/** Public endpoint, no auth. */
const LANDING_STATS_URL = "wss://mulearn.org/ws/v1/public/landing-stats/";

interface LandingStats {
  counts: Counts | null;
  /** True only when there is nothing to show; a failure after data arrived keeps the last counts. */
  hasError: boolean;
}

const FIRST_MESSAGE_TIMEOUT_MS = 8000;
const INITIAL_STATE: LandingStats = { counts: null, hasError: false };

// One connection shared by every component on the page: opened by the first subscriber, closed by the last.
let state = INITIAL_STATE;
let disconnect: (() => void) | null = null;
const listeners = new Set<() => void>();

function setState(next: LandingStats) {
  state = next;
  for (const listener of listeners) listener();
}

function fail() {
  if (!state.counts && !state.hasError) setState({ counts: null, hasError: true });
}

function connect() {
  if (state.hasError) setState(INITIAL_STATE);

  let socket: WebSocket;
  try {
    socket = new WebSocket(LANDING_STATS_URL);
  } catch (error) {
    console.error("Failed to initialize WebSocket:", error);
    fail();
    return;
  }

  const controller = new AbortController();
  const { signal } = controller;
  const timeout = setTimeout(fail, FIRST_MESSAGE_TIMEOUT_MS);

  socket.addEventListener(
    "message",
    (event: MessageEvent) => {
      try {
        setState({ counts: JSON.parse(event.data) as Counts, hasError: false });
        clearTimeout(timeout);
      } catch (error) {
        console.error("Failed to parse WebSocket message:", error);
        fail();
      }
    },
    { signal },
  );
  socket.addEventListener("error", fail, { signal });
  socket.addEventListener("close", fail, { signal });

  disconnect = () => {
    clearTimeout(timeout);
    controller.abort();
    socket.close();
  };
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) connect();

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      disconnect?.();
      disconnect = null;
    }
  };
}

const getSnapshot = () => state;
const getServerSnapshot = () => INITIAL_STATE;

export function useLandingStats() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
