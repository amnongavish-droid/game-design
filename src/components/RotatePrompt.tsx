import { useState } from 'react';

/** Asks a phone held upright to turn sideways. CSS decides when it shows (touch screens in
 * portrait only); this just lets the player wave it away and play upright. */
export function RotatePrompt() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="rotate-prompt" role="dialog" aria-label="Turn your phone sideways">
      <svg viewBox="0 0 48 48" width="72" height="72" aria-hidden="true">
        <rect x="4" y="18" width="30" height="18" rx="4" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <path d="M24 6a18 18 0 0 1 18 18M37 19l5 6 4-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <p>Turn your phone sideways to play.</p>
      <button onClick={() => setDismissed(true)}>Play upright anyway</button>
    </div>
  );
}
