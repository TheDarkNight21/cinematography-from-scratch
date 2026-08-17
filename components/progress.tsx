"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

const PROGRESS_KEY = "cfs-progress";
const CAMERA_KEY = "cfs-camera";

interface ProgressState {
  ready: boolean;
  completed: Set<string>;
  toggle: (id: string) => void;
  reset: () => void;
  camera: string;
  setCamera: (slug: string) => void;
}

const ProgressContext = createContext<ProgressState | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [camera, setCameraState] = useState("iphone");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_KEY);
      if (saved) setCompleted(new Set(JSON.parse(saved) as string[]));
      const cam = localStorage.getItem(CAMERA_KEY);
      if (cam) setCameraState(cam);
    } catch {
      // corrupt storage — start fresh
    }
    setReady(true);
  }, []);

  const toggle = useCallback((id: string) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      localStorage.setItem(PROGRESS_KEY, JSON.stringify([...next]));
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    setCompleted(new Set());
    localStorage.removeItem(PROGRESS_KEY);
  }, []);

  const setCamera = useCallback((slug: string) => {
    setCameraState(slug);
    localStorage.setItem(CAMERA_KEY, slug);
  }, []);

  return (
    <ProgressContext.Provider
      value={{ ready, completed, toggle, reset, camera, setCamera }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}
