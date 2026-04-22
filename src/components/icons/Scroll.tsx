import type { SVGProps } from 'react';

const Scroll = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={49}
    height={64}
    fill="none"
    {...props}
  >
    <path
      fill="#F9F9F9"
      d="M24.25 11.85V1v10.85Zm0 20.15v-9.3V32Zm0 31c18.6 0 23.25-13.981 23.25-31S42.85 1 24.25 1 1 14.981 1 32s4.65 31 23.25 31Z"
    />
    <path
      stroke="#000"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M24.25 11.85V1m0 0C42.85 1 47.5 14.981 47.5 32s-4.65 31-23.25 31S1 49.019 1 32 5.65 1 24.25 1Zm0 31v-9.3"
    />
    <path
      fill="#2753BA"
      d="M23 11.5c3.643-3.172 1.5.5 1.5.5h2l1 .5c-3.323.791 1.115-.21 1 2.5-.115 2.71-.15 2.602.5 5 .627 2.313-.5-.5-1.5 1.5.831 2.97-.5-1.76-.5 1l-3 .5-3.5-1.5-1-7L20 13s-1.43 2.358 3-1.5Z"
    />
    <path
      stroke="#000"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M1.351 32h45.623M28.9 16.5c0-1.444 0-2.167-.236-2.737a3.1 3.1 0 0 0-1.677-1.674c-.57-.239-1.292-.239-2.737-.239s-2.167 0-2.737.236a3.1 3.1 0 0 0-1.674 1.677c-.239.57-.239 1.293-.239 2.737v1.55c0 1.445 0 2.167.236 2.737a3.1 3.1 0 0 0 1.677 1.674c.57.24 1.292.24 2.737.24s2.167 0 2.737-.236a3.1 3.1 0 0 0 1.674-1.678c.239-.57.239-1.292.239-2.737V16.5Z"
    />
    <path
      stroke="#000"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M24.25 11.85V1m0 0C42.85 1 47.5 14.981 47.5 32s-4.65 31-23.25 31S1 49.019 1 32 5.65 1 24.25 1Zm0 31v-9.3"
    />
  </svg>
);
export default Scroll;
