/**
 * Shared public-facing stats card component.
 *
 * Variants:
 * - "light": Warm beige rounded container with deep purple numbers,
 *   muted grey labels, and a responsive 2x2 grid.
 * - "dark": Near-black rounded cards in a 2x2 mobile / 4-column desktop row
 *   with gold/yellow numbers and muted labels.
 */
export const LIGHT_CLINIC_STATS = [
  { value: "97%", label: "Graft Survival Rate" },
  { value: "4.7★", label: "Google Rating" },
  { value: "57K+", label: "Happy Patients" },
  { value: "0%", label: "EMI Available" },
];

export const DARK_CLINIC_STATS = [
  { value: "97%", label: "Graft Survival" },
  { value: "57K+", label: "Patients" },
  { value: "12+", label: "Years" },
  { value: "4.7★", label: "Google Rating" },
];

export const DEFAULT_CLINIC_HIGHLIGHTS = LIGHT_CLINIC_STATS;

export default function ClinicHighlightsCard({
  variant = "light",
  items,
  className = "",
}) {
  const resolvedItems =
    items || (variant === "dark" ? DARK_CLINIC_STATS : LIGHT_CLINIC_STATS);

  if (variant === "dark") {
    return (
      <div className={`grid grid-cols-2 sm:grid-cols-4 gap-3 ${className}`.trim()}>
        {resolvedItems.map((item) => (
          <div
            key={item.label}
            className="flex flex-col items-center justify-center py-3 px-2 rounded-xl text-center min-w-0"
            style={{
              background: "#1a1a1a",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <span
              className="text-lg font-bold leading-snug"
              style={{ color: "var(--accent-gold)" }}
            >
              {item.value}
            </span>
            <span
              className="text-[10px] mt-0.5 leading-tight"
              style={{ color: "#9ca3af" }}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl p-6 ${className}`.trim()}
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-light)",
      }}
    >
      <div className="grid grid-cols-2 gap-5">
        {resolvedItems.map((item) => (
          <div key={item.label} className="min-w-0">
            <p
              className="text-2xl font-bold leading-snug"
              style={{ color: "var(--text-primary)" }}
            >
              {item.value}
            </p>
            <p
              className="text-[11px] font-medium mt-0.5 leading-tight"
              style={{ color: "var(--text-muted)" }}
            >
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
