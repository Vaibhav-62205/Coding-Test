import React from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-5 px-6">
      <div
        className="w-20 h-20 rounded-3xl flex items-center justify-center"
        style={{
          background: "rgba(239,68,68,0.1)",
          border: "1px solid rgba(239,68,68,0.3)",
        }}
      >
        <AlertTriangle size={32} style={{ color: "#ef4444" }} />
      </div>

      <div className="text-center max-w-sm">
        <h2
          className="font-display text-3xl tracking-widest mb-2"
          style={{ color: "var(--text-primary)" }}
        >
          HOLONET OFFLINE
        </h2>
        <p
          className="font-body text-sm mb-1"
          style={{ color: "var(--text-muted)" }}
        >
          {message || "Unable to connect to the Galactic Archives."}
        </p>
        <p className="font-mono text-xs" style={{ color: "var(--text-muted)" }}>
          Check your connection and try again.
        </p>
      </div>

      <button
        onClick={onRetry}
        className="flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm transition-all duration-200 hover:scale-105 active:scale-95"
        style={{
          background: "linear-gradient(135deg, var(--gold), #d97706)",
          color: "#000",
          boxShadow: "0 8px 24px var(--glow)",
        }}
      >
        <RefreshCw size={15} />
        Retry Connection
      </button>
    </div>
  );
}
