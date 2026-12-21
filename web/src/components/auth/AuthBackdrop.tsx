import { SvgOnyxWordmark } from "@opal/logos";

const ORANGE = "#E8590C";

/**
 * The brand panel beside the auth forms: a "p" much larger than the screen,
 * built from the logo's own parts (one stem, one ring), cropped by the edge.
 * It has no text, so it needs no translation.
 */
export default function AuthBackdrop() {
  return (
    <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-background-neutral-02 p-12">
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 600 900"
        preserveAspectRatio="xMidYMax slice"
        fill="none"
      >
        <rect
          x="70"
          y="250"
          width="150"
          height="900"
          rx="6"
          fill={ORANGE}
          opacity="0.13"
        />
        <circle
          cx="330"
          cy="470"
          r="215"
          stroke={ORANGE}
          strokeWidth="150"
          opacity="0.13"
        />
        <circle
          cx="330"
          cy="470"
          r="330"
          stroke={ORANGE}
          strokeWidth="2"
          opacity="0.4"
        />
        <circle
          cx="330"
          cy="470"
          r="395"
          stroke={ORANGE}
          strokeWidth="2"
          opacity="0.22"
        />
      </svg>
      <div className="relative">
        <SvgOnyxWordmark size={34} />
      </div>
    </div>
  );
}
