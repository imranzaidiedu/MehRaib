/**
 * Fixed, non-interactive page background: warm champagne parchment with a soft damask
 * pattern, sunlit glow and vignette. Colours live in styles.css (.royal-backdrop).
 */
export function Backdrop() {
  return (
    <div className="royal-backdrop" aria-hidden="true">
      <div className="royal-backdrop-damask" />
      <div className="royal-backdrop-glow" />
    </div>
  );
}
