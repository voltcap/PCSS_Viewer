import { type SVGProps } from 'react';

export const ArrowUp = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={16}
    fill="none"
    {...props}
  >
    <path
      fill="#C7D6FC"
      d="m8 4.667 5.333 5.357-1.296 1.302L8 7.27l-4.038 4.057-1.296-1.302L8 4.667Z"
    />
  </svg>
);
