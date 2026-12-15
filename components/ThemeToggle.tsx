"use client";

import { useEffect, useRef, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setIsDark(
      document.documentElement.classList.contains("dark")
    );
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const newIsDark = !root.classList.contains("dark");

    const rect = buttonRef.current?.getBoundingClientRect();

    // Find the center of the toggle button
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : 0;

    root.style.setProperty("--x", `${x}px`);
    root.style.setProperty("--y", `${y}px`);

    const applyTheme = () => {
      root.classList.toggle("dark", newIsDark);
      localStorage.setItem("theme", newIsDark ? "dark" : "light");
      setIsDark(newIsDark);
    };

    const doc = document as Document & {
      startViewTransition?: (callback: () => void) => unknown;
    };

    if (!doc.startViewTransition) {
      applyTheme();
      return;
    }

    doc.startViewTransition(() => {
      applyTheme();
    });
  };

  return (
    <button
      ref={buttonRef}
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      className="cursor-pointer z-50 fixed right-6 top-6 p-2 rounded-full bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors"
    >
      {isDark ? (
        <Sun size={20} />
      ) : (
        <Moon size={20} />
      )}
    </button>
  );
}