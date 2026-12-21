import { Section } from "@opal/layouts";

const ORANGE = "#E8590C";

interface LandingArtProps {
  question: string;
  answer: string;
}

/**
 * The hero picture: the logo's stem and ring, drawn very large, with a short
 * chat in front of it. The chat text comes from the caller, so it is translated.
 */
export default function LandingArt({ question, answer }: LandingArtProps) {
  return (
    <figure className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-16 bg-background-neutral-02">
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 400 500"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <rect
          x="60"
          y="120"
          width="96"
          height="520"
          rx="4"
          fill={ORANGE}
          opacity="0.14"
        />
        <circle
          cx="236"
          cy="230"
          r="130"
          stroke={ORANGE}
          strokeWidth="96"
          opacity="0.14"
        />
        <circle
          cx="236"
          cy="230"
          r="210"
          stroke={ORANGE}
          strokeWidth="2"
          opacity="0.4"
        />
      </svg>
      <Section className="relative" gap={3} padding={[0, 8]}>
        <div className="self-end rounded-12 bg-background-tint-00 px-4 py-3 text-sm text-text-05 shadow-box-01">
          {question}
        </div>
        <div className="self-start rounded-12 border border-border-01 bg-background-tint-00 px-4 py-3 text-sm text-text-04 shadow-box-01">
          {answer}
        </div>
      </Section>
    </figure>
  );
}
