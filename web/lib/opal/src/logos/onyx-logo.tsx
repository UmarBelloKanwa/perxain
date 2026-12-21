import type { IconProps } from "@opal/types";
const SvgPerxainLogo = ({ size, ...props }: IconProps) => (
  <svg
    height={size}
    viewBox="0 0 128 128"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle cx="64" cy="64" r="64" fill="#E8590C" />
    <rect x="34" y="34" width="17" height="66" rx="2" fill="#F4F1EA" />
    <circle cx="72" cy="58" r="22" stroke="#F4F1EA" strokeWidth="17" />
  </svg>
);
export default SvgPerxainLogo;
