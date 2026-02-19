import React from "react";
import { User, ChevronRight } from "lucide-react";
import { getCharacterId, getRandomSilhouette } from "../lib/utils";

const FACTION_COLORS = [
  {
    bg: "rgba(217,119,6,0.08)",
    border: "rgba(217,119,6,0.3)",
    accent: "#d97706",
  },
  {
    bg: "rgba(59,130,246,0.08)",
    border: "rgba(59,130,246,0.3)",
    accent: "#3b82f6",
  },
  {
    bg: "rgba(16,185,129,0.08)",
    border: "rgba(16,185,129,0.3)",
    accent: "#10b981",
  },
  {
    bg: "rgba(139,92,246,0.08)",
    border: "rgba(139,92,246,0.3)",
    accent: "#8b5cf6",
  },
  {
    bg: "rgba(239,68,68,0.08)",
    border: "rgba(239,68,68,0.3)",
    accent: "#ef4444",
  },
];

export default function CharacterCard({ character, index, onClick }) {
  const id = getCharacterId(character.url);
  const color = FACTION_COLORS[parseInt(id) % FACTION_COLORS.length];
  const icon = getRandomSilhouette(id);
  const filmCount = character.films?.length || 0;

  return (
    <button
      onClick={() => onClick(character)}
      className="card-hover glass-card rounded-2xl p-5 text-left w-full group relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-yellow-400"
      style={{
        animationDelay: `${index * 60}ms`,
        animationFillMode: "both",
        animation: `slideUp 0.5s ease-out ${index * 60}ms both`,
        boxShadow: "0 4px 24px rgba(0,0,0,0.1)",
        borderColor: color.border,
      }}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${color.bg} 0%, transparent 70%)`,
        }}
      />

      <div
        className="absolute top-4 right-4 font-mono text-xs px-2 py-0.5 rounded-full"
        style={{
          background: color.bg,
          border: `1px solid ${color.border}`,
          color: color.accent,
        }}
      >
        #{String(id).padStart(3, "0")}
      </div>

      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 text-2xl  group-hover:scale-110 "
        style={{
          background: `linear-gradient(135deg, ${color.bg}, transparent)`,
          border: `1px solid ${color.border}`,
        }}
      >
        {icon}
      </div>

      <h3
        className="font-display text-xl tracking-wider mb-1 transition-colors duration-200 group-hover:text-yellow-500 leading-tight"
        style={{ color: "var(--text-primary)" }}
      >
        {character.name}
      </h3>

      <div className="flex items-center gap-3 mt-3">
        <div className="flex items-center gap-1.5">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: color.accent }}
          />
          <span
            className="font-mono text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            {character.birth_year}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <User size={10} style={{ color: "var(--text-muted)" }} />
          <span
            className="font-mono text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            {filmCount} {filmCount === 1 ? "film" : "films"}
          </span>
        </div>
      </div>

      <div
        className="flex items-center justify-between mt-4 pt-3"
        style={{ borderTop: "1px solid var(--border)" }}
      >
        <span
          className="text-xs font-medium"
          style={{ color: "var(--text-muted)" }}
        >
          View details
        </span>
        <ChevronRight
          size={14}
          className="transition-transform duration-200 group-hover:translate-x-1"
          style={{ color: color.accent }}
        />
      </div>
    </button>
  );
}
