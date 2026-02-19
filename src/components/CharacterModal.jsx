import React, { useEffect } from "react";
import { X, Calendar, Film, Ruler, Weight, Star, User } from "lucide-react";
import {
  formatDate,
  cmToMeters,
  formatMass,
  getCharacterId,
  getRandomSilhouette,
} from "../lib/utils";

const FACTION_COLORS = [
  {
    bg: "rgba(217,119,6,0.12)",
    border: "rgba(217,119,6,0.4)",
    accent: "#d97706",
    light: "#fbbf24",
  },
  {
    bg: "rgba(59,130,246,0.12)",
    border: "rgba(59,130,246,0.4)",
    accent: "#3b82f6",
    light: "#60a5fa",
  },
  {
    bg: "rgba(16,185,129,0.12)",
    border: "rgba(16,185,129,0.4)",
    accent: "#10b981",
    light: "#34d399",
  },
  {
    bg: "rgba(139,92,246,0.12)",
    border: "rgba(139,92,246,0.4)",
    accent: "#8b5cf6",
    light: "#a78bfa",
  },
  {
    bg: "rgba(239,68,68,0.12)",
    border: "rgba(239,68,68,0.4)",
    accent: "#ef4444",
    light: "#f87171",
  },
];

function StatRow({ icon: Icon, label, value, accent }) {
  return (
    <div
      className="flex items-center gap-4 py-3.5"
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{
          background: "var(--bg-secondary)",
          border: "1px solid var(--border)",
        }}
      >
        <Icon size={16} style={{ color: accent }} />
      </div>
      <div className="flex-1 min-w-0">
        <p
          className="font-mono text-xs uppercase tracking-widest mb-0.5"
          style={{ color: "var(--text-muted)" }}
        >
          {label}
        </p>
        <p
          className="font-body font-medium text-sm truncate"
          style={{ color: "var(--text-primary)" }}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

export default function CharacterModal({ character, onClose }) {
  const id = getCharacterId(character.url);
  const color = FACTION_COLORS[parseInt(id) % FACTION_COLORS.length];
  const icon = getRandomSilhouette(id);
  const filmCount = character.films?.length || 0;

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="modal-overlay fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="modal-content glass-card rounded-3xl w-full max-w-md relative overflow-hidden"
        style={{
          maxHeight: "90vh",
          overflowY: "auto",
          border: `1px solid ${color.border}`,
          boxShadow: `0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px ${color.border}, inset 0 1px 0 rgba(255,255,255,0.05)`,
        }}
      >
        <div
          className="absolute inset-x-0 top-0 h-48 pointer-events-none"
          style={{
            background: `linear-gradient(180deg, ${color.bg} 0%, transparent 100%)`,
          }}
        />

        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
          style={{
            background: "var(--bg-secondary)",
            border: "1px solid var(--border)",
            color: "var(--text-muted)",
          }}
        >
          <X size={14} />
        </button>

        <div className="relative z-10 p-7">
          <div className="flex items-start gap-5 mb-7">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0 animate-float"
              style={{
                background: `linear-gradient(135deg, ${color.bg}, var(--bg-secondary))`,
                border: `1px solid ${color.border}`,
                boxShadow: `0 8px 24px rgba(0,0,0,0.2)`,
              }}
            >
              {icon}
            </div>
            <div className="pt-1">
              <div
                className="font-mono text-xs mb-2 px-2 py-0.5 rounded-full inline-block"
                style={{
                  background: color.bg,
                  border: `1px solid ${color.border}`,
                  color: color.accent,
                }}
              >
                CHARACTER #{String(id).padStart(3, "0")}
              </div>
              <h2
                className="font-display text-3xl tracking-wider leading-none"
                style={{ color: "var(--text-primary)" }}
              >
                {character.name}
              </h2>
              <p
                className="font-body text-sm mt-1"
                style={{ color: "var(--text-muted)" }}
              >
                Born {character.birth_year || "Unknown"}
              </p>
            </div>
          </div>

          <div
            className="h-px mb-1"
            style={{
              background: `linear-gradient(90deg, ${color.accent}, transparent)`,
            }}
          />

          <div className="mb-2">
            <StatRow
              icon={Ruler}
              label="Height"
              value={cmToMeters(character.height)}
              accent={color.accent}
            />
            <StatRow
              icon={Weight}
              label="Mass"
              value={formatMass(character.mass)}
              accent={color.accent}
            />
            <StatRow
              icon={Film}
              label="Film Appearances"
              value={`${filmCount} ${filmCount === 1 ? "Film" : "Films"}`}
              accent={color.accent}
            />
            <StatRow
              icon={Calendar}
              label="Added to Archives"
              value={formatDate(character.created)}
              accent={color.accent}
            />
            <div className="flex items-center gap-4 py-3.5">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: "var(--bg-secondary)",
                  border: "1px solid var(--border)",
                }}
              >
                <Star size={16} style={{ color: color.accent }} />
              </div>
              <div>
                <p
                  className="font-mono text-xs uppercase tracking-widest mb-0.5"
                  style={{ color: "var(--text-muted)" }}
                >
                  Birth Year
                </p>
                <p
                  className="font-body font-medium text-sm"
                  style={{ color: "var(--text-primary)" }}
                >
                  {character.birth_year || "Unknown"}
                </p>
              </div>
            </div>
          </div>

          <div
            className="rounded-2xl p-4 mt-4"
            style={{
              background: color.bg,
              border: `1px solid ${color.border}`,
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <span
                className="font-mono text-xs uppercase tracking-widest"
                style={{ color: color.accent }}
              >
                Galactic Presence
              </span>
              <span
                className="font-display text-lg"
                style={{ color: color.light }}
              >
                {filmCount} / 6
              </span>
            </div>
            <div
              className="w-full h-2 rounded-full"
              style={{ background: "var(--bg-secondary)" }}
            >
              <div
                className="h-2 rounded-full stat-bar"
                style={{
                  width: `${Math.min((filmCount / 6) * 100, 100)}%`,
                  background: `linear-gradient(90deg, ${color.accent}, ${color.light})`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
