import { type SVGProps } from 'react';

export const ArrowDown = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={16}
    fill="none"
    {...props}
  >
    <path
      fill="#C7D6FC"
      d="M8 11.326 2.667 5.97l1.296-1.302L8 8.724l4.038-4.057 1.296 1.302L8 11.326Z"
    />
  </svg>
);
