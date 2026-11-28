"use client";

import { useSyncExternalStore } from "react";
import {
  isFighterRegistrationOpen,
  isPresale1Open,
} from "@/lib/event-config";

interface EventPhaseSnapshot {
  fighterRegistrationOpen: boolean;
  presale1Open: boolean;
}

let cachedSnapshot: EventPhaseSnapshot = {
  fighterRegistrationOpen: isFighterRegistrationOpen(),
  presale1Open: isPresale1Open(),
};

const SERVER_SNAPSHOT: EventPhaseSnapshot = {
  fighterRegistrationOpen: isFighterRegistrationOpen(),
  presale1Open: isPresale1Open(),
};

const listeners = new Set<() => void>();
let intervalId: ReturnType<typeof setInterval> | null = null;
let visibilityBound = false;

function refreshSnapshot() {
  const nextFighter = isFighterRegistrationOpen();
  const nextPresale = isPresale1Open();

  if (
    nextFighter !== cachedSnapshot.fighterRegistrationOpen ||
    nextPresale !== cachedSnapshot.presale1Open
  ) {
    cachedSnapshot = {
      fighterRegistrationOpen: nextFighter,
      presale1Open: nextPresale,
    };
    listeners.forEach((cb) => cb());
  }
}

function subscribe(callback: () => void): () => void {
  listeners.add(callback);

  if (typeof window !== "undefined") {
    refreshSnapshot();

    if (!intervalId) {
      intervalId = setInterval(refreshSnapshot, 15_000);
    }
    if (!visibilityBound) {
      visibilityBound = true;
      document.addEventListener("visibilitychange", refreshSnapshot);
    }
  }

  return () => {
    listeners.delete(callback);
    if (listeners.size === 0) {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
      if (visibilityBound && typeof document !== "undefined") {
        document.removeEventListener("visibilitychange", refreshSnapshot);
        visibilityBound = false;
      }
    }
  };
}

function getSnapshot(): EventPhaseSnapshot {
  return cachedSnapshot;
}

function getServerSnapshot(): EventPhaseSnapshot {
  return SERVER_SNAPSHOT;
}

/**
 * Reactive, SSR-safe hook that tracks whether Fighter Registration and
 * Presale 1 windows are currently active against 30 November 2026 23:59:59 WIB.
 */
export function useEventPhase(): EventPhaseSnapshot {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
