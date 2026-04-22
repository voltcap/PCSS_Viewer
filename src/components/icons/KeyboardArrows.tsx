import type { SVGProps } from 'react';

const KeyboardArrows = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={90}
    height={30}
    fill="none"
    {...props}
  >
    <path
      fill="#F9F9F9"
      d="M25.875.841h-22.5a2.247 2.247 0 0 0-2.25 2.243v22.43a2.247 2.247 0 0 0 2.25 2.243h22.5a2.247 2.247 0 0 0 2.25-2.243V3.084a2.247 2.247 0 0 0-2.25-2.243Z"
    />
    <path
      fill="#888"
      d="M19 20V10l-9 5 9 5Z"
    />
    <path
      fill="#F9F9F9"
      d="M86.625.841h-22.5a2.247 2.247 0 0 0-2.25 2.243v22.43a2.247 2.247 0 0 0 2.25 2.243h22.5a2.247 2.247 0 0 0 2.25-2.243V3.084a2.247 2.247 0 0 0-2.25-2.243Z"
    />
    <path
      fill="#888"
      d="M71.002 19.222v-10l9 5-9 5Z"
    />
    <mask
      id="a"
      width={28}
      height={14}
      x={31}
      y={0}
      maskUnits="userSpaceOnUse"
      style={{
        maskType: 'luminance',
      }}
    >
      <path
        fill="#fff"
        d="M31.5 3.084A2.247 2.247 0 0 1 33.75.841h22.5a2.247 2.247 0 0 1 2.25 2.243v10.654h-27V3.084Z"
      />
    </mask>
    <g mask="url(#a)">
      <path
        fill="#F9F9F9"
        d="M31.5 3.084A2.247 2.247 0 0 1 33.75.841h22.5a2.247 2.247 0 0 1 2.25 2.243v10.654h-27V3.084Z"
      />
      <path
        fill="#888"
        d="M42 10h7l-3.5-6-3.5 6Z"
      />
      <g
        filter="url(#b)"
        opacity={0.4}
      >
        <path
          fill="#000"
          d="M59.625 13.178H30.656v1.121h28.969v-1.121Z"
        />
      </g>
    </g>
    <mask
      id="c"
      width={28}
      height={14}
      x={31}
      y={14}
      maskUnits="userSpaceOnUse"
      style={{
        maskType: 'luminance',
      }}
    >
      <path
        fill="#fff"
        d="M31.5 14.86h27v10.654a2.247 2.247 0 0 1-2.25 2.243h-22.5a2.247 2.247 0 0 1-2.25-2.243V14.86Z"
      />
    </mask>
    <g mask="url(#c)">
      <path
        fill="#F9F9F9"
        d="M31.5 14.86h27v10.654a2.247 2.247 0 0 1-2.25 2.243h-22.5a2.247 2.247 0 0 1-2.25-2.243V14.86Z"
      />
      <path
        fill="#888"
        d="M49 18.5h-7l3.5 6 3.5-6Z"
      />
      <g filter="url(#d)">
        <path
          fill="#F9F9F9"
          d="M59.625 14.86H30.656v1.121h28.969V14.86Z"
        />
      </g>
      <g filter="url(#e)">
        <path
          fill="#F9F9F9"
          d="M59.625 14.86H30.656v1.682h28.969V14.86Z"
        />
      </g>
    </g>
    <defs>
      <filter
        id="b"
        width={36.969}
        height={9.122}
        x={26.656}
        y={9.177}
        colorInterpolationFilters="sRGB"
        filterUnits="userSpaceOnUse"
      >
        <feFlood
          floodOpacity={0}
          result="BackgroundImageFix"
        />
        <feBlend
          in="SourceGraphic"
          in2="BackgroundImageFix"
          result="shape"
        />
        <feGaussianBlur
          result="effect1_foregroundBlur_58_738"
          stdDeviation={2}
        />
      </filter>
      <filter
        id="d"
        width={34.969}
        height={7.122}
        x={27.656}
        y={11.86}
        colorInterpolationFilters="sRGB"
        filterUnits="userSpaceOnUse"
      >
        <feFlood
          floodOpacity={0}
          result="BackgroundImageFix"
        />
        <feBlend
          in="SourceGraphic"
          in2="BackgroundImageFix"
          result="shape"
        />
        <feGaussianBlur
          result="effect1_foregroundBlur_58_738"
          stdDeviation={1.5}
        />
      </filter>
      <filter
        id="e"
        width={34.969}
        height={7.682}
        x={27.656}
        y={11.86}
        colorInterpolationFilters="sRGB"
        filterUnits="userSpaceOnUse"
      >
        <feFlood
          floodOpacity={0}
          result="BackgroundImageFix"
        />
        <feBlend
          in="SourceGraphic"
          in2="BackgroundImageFix"
          result="shape"
        />
        <feGaussianBlur
          result="effect1_foregroundBlur_58_738"
          stdDeviation={1.5}
        />
      </filter>
    </defs>
  </svg>
);
export default KeyboardArrows;
