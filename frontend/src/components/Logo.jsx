import { LOGO_HEIGHT, LOGO_PATH, LOGO_WIDTH } from "../lib/logo";

// The wordmark. Berry on light, cream in dark mode. Set the size with a height or width class.
// The round pan logo is used for the browser tab and home screen icons (see public/).
export function Logo({ className = "h-7" }) {
  return (
    <svg
      viewBox={`0 0 ${LOGO_WIDTH} ${LOGO_HEIGHT}`}
      className={`fill-[#4f1d3a] dark:fill-[#f4ead8] ${className}`}
      role="img"
      aria-label="Pickle & Pan"
    >
      <path d={LOGO_PATH} />
    </svg>
  );
}
