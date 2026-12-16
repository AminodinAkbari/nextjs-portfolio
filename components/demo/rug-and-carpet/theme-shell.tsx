"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";

import { getRugThemeCssVars, type RugThemeMode } from "@/lib/rug-and-carpet";

interface RugThemeContextValue {
  mode: RugThemeMode;
  toggle: () => void;
}

const RugThemeContext = createContext<RugThemeContextValue | null>(null);

export function useRugTheme(): RugThemeContextValue {
  const ctx = useContext(RugThemeContext);
  if (!ctx) {
    throw new Error("useRugTheme must be used inside <RugThemeShell />");
  }
  return ctx;
}

/**
 * Scoped theme wrapper for the rug-and-carpet demo only.
 * Theme lives in local React state and is exposed as CSS custom properties on
 * this wrapper, so it never touches the portfolio's global ThemeProvider.
 */
export function RugThemeShell({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<RugThemeMode>("light");

  const toggle = useCallback(() => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const value = useMemo(() => ({ mode, toggle }), [mode, toggle]);
  const cssVars = useMemo(() => getRugThemeCssVars(mode) as React.CSSProperties, [mode]);

  return (
    <RugThemeContext.Provider value={value}>
      <div
        data-theme={mode}
        style={cssVars}
        className="tk-root min-h-screen bg-[var(--tk-bg)] text-[var(--tk-text)] transition-colors duration-300"
      >
        {children}
      </div>
    </RugThemeContext.Provider>
  );
}
