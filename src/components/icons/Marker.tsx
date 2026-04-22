import { type SVGProps } from 'react';

export const Marker = (props: SVGProps<SVGSVGElement>) => (
  <svg
    width="20"
    height="26"
    viewBox="0 0 20 26"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle
      cx="10"
      cy="10"
      r="10"
      fill="#fff"
    />
    <path
      d="M10 26L14.3301 17.75H5.66987L10 26Z"
      fill="#fff"
    />
  </svg>
);
