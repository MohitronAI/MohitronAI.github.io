"use client";

export default function PrintButton() {
  return (
    <button type="button" className="amber-btn" onClick={() => window.print()}>
      Print CV
    </button>
  );
}
