"use client";

import { useTheme } from "next-themes";
import React from "react";

import { useHasMounted } from "@/hooks";
import { type TWComponentProps } from "@/utils/cx";

export const ThemeSwitch: React.FC<TWComponentProps<"button">> = (props) => {
  const hasMounted = useHasMounted();
  const { theme, setTheme } = useTheme();

  if (!hasMounted) return null;

  const handleThemeSwitch = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <button
      id="theme-switch"
      type="button"
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      aria-label="auto"
      aria-live="polite"
      onClick={handleThemeSwitch}
      {...props}>
      <svg id="theme-switch-icon" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
        <mask id="moon">
          <rect x="0" y="0" width="100%" height="100%" fill="white" />
          <circle cx="26" cy="10" r="6" fill="black" />
        </mask>
        <circle id="sun" cx="12" cy="12" r="6" mask="url(#moon)" fill="currentColor" />
        <g id="sun-beams" stroke="currentColor">
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </g>
      </svg>
    </button>
  );
};
