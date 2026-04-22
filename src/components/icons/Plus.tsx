import type { SVGProps } from 'react';

const Plus = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={18}
    height={18}
    fill="none"
    {...props}
  >
    <path
      fill="#F9F9F9"
      fillRule="evenodd"
      d="M6 2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4h4a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-4v4a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-4H2a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4V2Z"
      clipRule="evenodd"
    />
  </svg>
);
export default Plus;
