"use client";

type Props = {
  onMinimize: () => void;
  onRestore: () => void;
  onClose: () => void;
  restoreLabel: string;
  closeLabel: string;
  compact?: boolean;
};

export default function WindowControls({
  onMinimize,
  onRestore,
  onClose,
  restoreLabel,
  closeLabel,
  compact = false,
}: Props) {
  const size = compact ? 26 : 29;
  return (
    <div className="win-controls" role="group" aria-label="Window controls">
      <button
        type="button"
        className="win-ctrl"
        style={{ width: size, height: size }}
        aria-label="Minimize"
        title="Minimize"
        onClick={onMinimize}
      >
        <svg viewBox="0 0 16 16" width="12" height="12" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="3" y="11" width="10" height="2" fill="currentColor" />
        </svg>
      </button>
      <button
        type="button"
        className="win-ctrl"
        style={{ width: size, height: size }}
        aria-label={restoreLabel}
        title={restoreLabel}
        onClick={onRestore}
      >
        <svg viewBox="0 0 16 16" width="12" height="12" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="2" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <rect x="6" y="6" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <button
        type="button"
        className="win-ctrl win-close"
        style={{ width: size, height: size }}
        aria-label={closeLabel}
        title={closeLabel}
        onClick={onClose}
      >
        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
          <path d="M3 3 L13 13 M13 3 L3 13" stroke="currentColor" strokeWidth="2" fill="none" />
        </svg>
      </button>
    </div>
  );
}
