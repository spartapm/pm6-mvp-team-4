"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  clearLocalRun,
  emptyRun,
  loadLocalRun,
  saveLocalRun,
  syncRun,
} from "./store";
import type { RunState } from "./types";

interface RunContextValue {
  run: RunState;
  ready: boolean;
  // 부분 업데이트 + 로컬 저장 + Supabase best-effort 동기화
  update: (patch: Partial<RunState>) => Promise<void>;
  reset: () => void;
}

const RunContext = createContext<RunContextValue | null>(null);

export function RunProvider({ children }: { children: React.ReactNode }) {
  const [run, setRun] = useState<RunState>(emptyRun());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const local = loadLocalRun();
    if (local) setRun(local);
    setReady(true);
  }, []);

  const update = useCallback(async (patch: Partial<RunState>) => {
    let next: RunState = emptyRun();
    setRun((prev) => {
      next = { ...prev, ...patch };
      saveLocalRun(next);
      return next;
    });
    // Supabase 동기화 (실패해도 무시)
    const id = await syncRun(next);
    if (id && id !== next.id) {
      setRun((prev) => {
        const withId = { ...prev, id };
        saveLocalRun(withId);
        return withId;
      });
    }
  }, []);

  const reset = useCallback(() => {
    clearLocalRun();
    setRun(emptyRun());
  }, []);

  const value = useMemo(
    () => ({ run, ready, update, reset }),
    [run, ready, update, reset]
  );

  return <RunContext.Provider value={value}>{children}</RunContext.Provider>;
}

export function useRun() {
  const ctx = useContext(RunContext);
  if (!ctx) throw new Error("useRun must be used within RunProvider");
  return ctx;
}
