import React from "react";
import { Sun, Moon, Zap } from "lucide-react";

export default function Header({ theme, onToggleTheme }) {
  return (
    <header className="relative z-20 w-full px-6 py-5 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{
            background: "var(--gold)",
            boxShadow: "0 0 16px var(--glow)",
          }}
        >
          <Zap size={18} className="text-black" fill="black" />
        </div>
      </div>

      <button
        onClick={onToggleTheme}
        className="relative w-14 h-7 rounded-full flex items-center transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2"
        style={{
          background:
            theme === "dark"
              ? "linear-gradient(135deg, #1a2a4a, #0d1526)"
              : "linear-gradient(135deg, #fde68a, #fbbf24)",
          border: "1px solid var(--border)",
          boxShadow: "0 0 12px var(--glow)",
          focusRingOffset: "var(--bg-primary)",
        }}
        aria-label="Toggle theme"
      >
        <span
          className="absolute w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300 shadow-md"
          style={{
            left: theme === "dark" ? "calc(100% - 22px)" : "2px",
            background: theme === "dark" ? "#fbbf24" : "#fff",
          }}
        >
          {theme === "dark" ? (
            <Moon
              size={11}
              className="text-space-900"
              style={{ color: "#020817" }}
            />
          ) : (
            <Sun size={11} style={{ color: "#d97706" }} />
          )}
        </span>
      </button>
    </header>
  );
}
