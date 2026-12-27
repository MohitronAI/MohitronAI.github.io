"use client";

type Props = {
  onMinimize: () => void;
  onToggleSize: () => void;
  onClose: () => void;
  maximized: boolean;
  closeLabel: string;
};

export default function WindowControls({
  onMinimize,
  onToggleSize,
  onClose,
  maximized,
  closeLabel,
}: Props) {
  const sizeLabel = maximized ? "Restore down" : "Maximize";
  return (
    <div className="win-controls" role="group" aria-label="Window controls">
      <button
        type="button"
        className="win-ctrl"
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
        aria-label={sizeLabel}
        title={sizeLabel}
        onClick={onToggleSize}
      >
        <svg viewBox="0 0 16 16" width="12" height="12" shapeRendering="crispEdges" aria-hidden="true">
          {maximized ? (
            <path d="M6 6V3h7v7h-3M3 6h7v7H3z" fill="none" stroke="currentColor" strokeWidth="1.5" />
          ) : (
            <rect x="3" y="3" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
          )}
        </svg>
      </button>
      <button
        type="button"
        className="win-ctrl win-close"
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
