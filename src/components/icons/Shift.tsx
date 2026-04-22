import type { SVGProps } from 'react';

const Shift = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={67}
    height={59}
    fill="none"
    {...props}
  >
    <g filter="url(#a)">
      <rect
        width={59}
        height={48}
        x={4}
        y={3}
        fill="#F9F9F9"
        rx={8}
        shapeRendering="crispEdges"
      />
      <path
        fill="#888"
        d="M17.347 24.71c-.045-.458-.24-.814-.585-1.068-.345-.254-.812-.38-1.403-.38-.402 0-.74.056-1.017.17-.277.11-.489.263-.637.46-.144.197-.216.42-.216.67a.958.958 0 0 0 .131.546c.099.155.233.29.403.403.17.11.368.207.591.29.224.08.462.148.716.205l1.046.25a7.37 7.37 0 0 1 1.397.454c.425.19.792.423 1.103.7.31.276.55.601.721.976.174.375.264.805.267 1.29-.003.712-.185 1.33-.545 1.852-.356.52-.871.923-1.546 1.21-.67.285-1.479.427-2.426.427-.94 0-1.757-.144-2.454-.432-.693-.288-1.235-.714-1.625-1.278-.387-.569-.59-1.271-.608-2.108h2.38c.027.39.139.715.336.977.2.257.468.452.8.585.338.129.719.193 1.143.193.417 0 .778-.06 1.085-.181.31-.122.551-.29.722-.506.17-.216.255-.464.255-.744a.967.967 0 0 0-.233-.66c-.151-.178-.375-.33-.67-.454a6.82 6.82 0 0 0-1.074-.341l-1.267-.318c-.981-.239-1.756-.612-2.324-1.12-.568-.507-.85-1.19-.846-2.05-.004-.705.183-1.32.562-1.847.383-.527.907-.938 1.574-1.233.667-.296 1.424-.444 2.273-.444.863 0 1.617.148 2.261.444.648.295 1.152.706 1.511 1.233.36.526.546 1.136.557 1.83h-2.358ZM21.52 33V21.364h2.46v4.8h4.995v-4.8h2.454V33h-2.454v-4.807h-4.995V33h-2.46Zm14.398-11.636V33h-2.46V21.364h2.46ZM37.94 33V21.364h7.705v2.028H40.4v2.773h4.733v2.028h-4.733V33h-2.46Zm8.916-9.608v-2.028h9.557v2.028h-3.562V33H50.42v-9.608h-3.563Z"
      />
    </g>
    <defs>
      <filter
        id="a"
        width={67}
        height={59}
        x={0}
        y={0}
        colorInterpolationFilters="sRGB"
        filterUnits="userSpaceOnUse"
      >
        <feFlood
          floodOpacity={0}
          result="BackgroundImageFix"
        />
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        />
        <feOffset />
        <feGaussianBlur stdDeviation={1.5} />
        <feComposite
          in2="hardAlpha"
          operator="out"
        />
        <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.45 0" />
        <feBlend
          in2="BackgroundImageFix"
          mode="multiply"
          result="effect1_dropShadow_58_677"
        />
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        />
        <feOffset dy={4} />
        <feGaussianBlur stdDeviation={2} />
        <feComposite
          in2="hardAlpha"
          operator="out"
        />
        <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
        <feBlend
          in2="effect1_dropShadow_58_677"
          result="effect2_dropShadow_58_677"
        />
        <feBlend
          in="SourceGraphic"
          in2="effect2_dropShadow_58_677"
          result="shape"
        />
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        />
        <feOffset dy={3} />
        <feComposite
          in2="hardAlpha"
          k2={-1}
          k3={1}
          operator="arithmetic"
        />
        <feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0" />
        <feBlend
          in2="shape"
          mode="screen"
          result="effect3_innerShadow_58_677"
        />
      </filter>
    </defs>
  </svg>
);
export default Shift;
