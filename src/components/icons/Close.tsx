import type { SVGProps } from 'react';

const Close = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={16}
    fill="none"
    {...props}
  >
    <path
      fill="#4B4B4B"
      d="M2.283 15.55.45 13.717 6.167 8 .45 2.283 2.283.45 8 6.167 13.717.45l1.833 1.833L9.833 8l5.717 5.717-1.833 1.833L8 9.833 2.283 15.55Z"
    />
  </svg>
);
export default Close;
