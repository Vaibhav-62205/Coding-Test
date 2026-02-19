import React from "react";

export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-6">
      <div className="relative w-16 h-16">
        <div
          className="absolute inset-0 rounded-full border-2 border-transparent"
          style={{
            borderTopColor: "var(--gold)",
            animation: "spin 1s linear infinite",
          }}
        />
        <div
          className="absolute inset-2 rounded-full border-2 border-transparent"
          style={{
            borderTopColor: "var(--gold-light)",
            animation: "spin 0.7s linear infinite reverse",
          }}
        />
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ color: "var(--gold)" }}
        >
          <span className="text-xl">🌟</span>
        </div>
      </div>

      <div className="text-center">
        <p
          className="font-display text-xl tracking-widest"
          style={{ color: "var(--text-primary)" }}
        >
          ACCESSING ARCHIVES
        </p>
        <p
          className="font-mono text-xs mt-1"
          style={{ color: "var(--text-muted)" }}
        >
          Connecting to the Holonet…
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 w-full max-w-5xl px-6 mt-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="glass-card rounded-2xl p-5"
            style={{
              animation: `pulse 1.5s ease-in-out ${i * 100}ms infinite`,
            }}
          >
            <div
              className="w-12 h-12 rounded-xl mb-4"
              style={{ background: "var(--bg-secondary)" }}
            />
            <div
              className="h-4 rounded-lg mb-2 w-3/4"
              style={{ background: "var(--bg-secondary)" }}
            />
            <div
              className="h-3 rounded-lg w-1/2"
              style={{ background: "var(--bg-secondary)" }}
            />
          </div>
        ))}
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
