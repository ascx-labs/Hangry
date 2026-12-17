import { memo, useId, type ReactNode } from "react";

const finishes = {
  sage: {
    body: "var(--color-phone-sage-body)",
    edge: "var(--color-phone-sage-edge)",
    light: "var(--color-phone-sage-light)",
    accent: "var(--color-phone-sage-accent)",
  },
  lavender: {
    body: "var(--color-phone-lavender-body)",
    edge: "var(--color-phone-lavender-edge)",
    light: "var(--color-phone-lavender-light)",
    accent: "var(--color-phone-lavender-accent)",
  },
  "mist-blue": {
    body: "var(--color-phone-mist-blue-body)",
    edge: "var(--color-phone-mist-blue-edge)",
    light: "var(--color-phone-mist-blue-light)",
    accent: "var(--color-phone-mist-blue-accent)",
  },
  black: {
    body: "var(--color-phone-black-body)",
    edge: "var(--color-phone-black-edge)",
    light: "var(--color-phone-black-light)",
    accent: "var(--color-phone-black-accent)",
  },
  white: {
    body: "var(--color-phone-white-body)",
    edge: "var(--color-phone-white-edge)",
    light: "var(--color-phone-white-light)",
    accent: "var(--color-phone-white-accent)",
  },
} as const;

interface IPhone17Props {
  color?: keyof typeof finishes;
  className?: string;
  label?: string;
  children?: ReactNode;
}

export const IPhone17 = memo(function IPhone17({
  color = "sage",
  className = "",
  label = "iPhone 17 front illustration",
  children,
}: IPhone17Props = {}) {
  const id = useId();
  const finish = finishes[color];
  const ref = (name: string) => `url(#${id}-${name})`;

  return (
    <svg
      aria-labelledby={`${id}-title`}
      viewBox="0 0 360 666"
      fill="none"
      className={`mx-auto h-auto w-full max-w-sm ${className}`}
    >
      <title id={`${id}-title`}>{label}</title>
      <PhoneDefinitions id={id} finish={finish} />

      {/* Front device: thin bezel, Dynamic Island, and an original abstract wallpaper. */}
      <g transform="translate(40 40)" filter={ref("shadow")}>
        <rect x="-2" y="96" width="4" height="27" rx="2" fill={finish.edge} />
        <rect x="-2" y="145" width="4" height="45" rx="2" fill={finish.edge} />
        <rect x="-2" y="201" width="4" height="45" rx="2" fill={finish.edge} />
        <rect x="278" y="154" width="4" height="64" rx="2" fill={finish.edge} />
        <rect x="278" y="352" width="4" height="48" rx="2" fill={finish.edge} />
        <rect
          width="280"
          height="586"
          rx="47"
          fill={ref("frame")}
          stroke={finish.light}
          strokeOpacity="0.6"
        />
        <rect
          x="4"
          y="4"
          width="272"
          height="578"
          rx="43"
          fill="var(--color-phone-bezel)"
          stroke="var(--color-phone-rim)"
        />
        <g clipPath={ref("display")}>
          {children != null ? (
            <foreignObject x="11" y="11" width="258" height="564">
              <div
                data-slot="iphone-screen"
                className="size-full scrollbar-none overflow-y-auto bg-background text-foreground"
              >
                {children}
              </div>
            </foreignObject>
          ) : (
            <g>
              <rect x="11" y="11" width="258" height="564" fill={ref("screen")} />
              <path
                d="M-60 465C10 205 199 191 279 316c66 103-57 188-141 159-86-30-38-132 29-104 43 18 7 70-19 51"
                stroke={ref("ribbon")}
                strokeWidth="91"
              />
              <path
                d="M-60 465C10 205 199 191 279 316c66 103-57 188-141 159-86-30-38-132 29-104 43 18 7 70-19 51"
                stroke={finish.light}
                strokeOpacity="0.65"
                strokeWidth="2"
              />
              <rect x="11" y="11" width="258" height="564" fill={ref("glass")} />
              <text
                x="140"
                y="106"
                textAnchor="middle"
                fill="var(--color-phone-control)"
                fontFamily="system-ui, sans-serif"
                fontSize="13"
                fontWeight="500"
              >
                Wednesday, September 17
              </text>
              <text
                x="140"
                y="177"
                textAnchor="middle"
                fill="var(--color-phone-control)"
                fontFamily="system-ui, sans-serif"
                fontSize="74"
                fontWeight="600"
                letterSpacing="-5"
              >
                9:41
              </text>
              <g
                fill="var(--color-white)"
                fillOpacity="0.16"
                stroke="var(--color-white)"
                strokeOpacity="0.2"
              >
                <circle cx="53" cy="527" r="19" />
                <circle cx="227" cy="527" r="19" />
              </g>
              <path
                d="M49 521h8l-2 5v9h-4v-9l-2-5Zm1-3h6"
                stroke="var(--color-white)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <rect
                x="218"
                y="522"
                width="18"
                height="12"
                rx="3"
                stroke="var(--color-white)"
                strokeWidth="1.5"
              />
              <circle cx="227" cy="528" r="3.5" stroke="var(--color-white)" strokeWidth="1.5" />
              <rect x="221" y="519" width="6" height="3" rx="1" fill="var(--color-white)" />
            </g>
          )}
        </g>
        <rect x="97" y="21" width="86" height="25" rx="12.5" fill="var(--color-phone-camera)" />
        <circle cx="170" cy="33.5" r="5" fill={ref("lens")} />
        <circle cx="169" cy="32" r="1.5" fill="var(--color-phone-lens)" opacity="0.55" />
        <rect
          x="97"
          y="560"
          width="86"
          height="4"
          rx="2"
          fill="var(--color-white)"
          fillOpacity="0.8"
        />
        <path d="M4 57v-9C4 24 24 4 48 4h184" stroke="var(--color-white)" strokeOpacity="0.6" />
      </g>
    </svg>
  );
});

const PhoneDefinitions = memo(function PhoneDefinitions({
  id,
  finish,
}: {
  id: string;
  finish: (typeof finishes)[keyof typeof finishes];
}) {
  return (
    <defs>
      <linearGradient
        id={`${id}-frame`}
        x1="0"
        y1="0"
        x2="280"
        y2="580"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor={finish.light} />
        <stop offset="0.15" stopColor={finish.edge} />
        <stop offset="0.48" stopColor={finish.body} />
        <stop offset="0.72" stopColor={finish.light} />
        <stop offset="1" stopColor={finish.edge} />
      </linearGradient>
      <linearGradient
        id={`${id}-glass`}
        x1="30"
        y1="15"
        x2="250"
        y2="570"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="var(--color-white)" stopOpacity="0.24" />
        <stop offset="0.5" stopColor="var(--color-white)" stopOpacity="0" />
        <stop offset="1" stopColor="var(--color-white)" stopOpacity="0.07" />
      </linearGradient>
      <linearGradient
        id={`${id}-screen`}
        x1="30"
        y1="0"
        x2="250"
        y2="580"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor={finish.light} />
        <stop offset="0.45" stopColor={finish.body} />
        <stop offset="1" stopColor={finish.accent} />
      </linearGradient>
      <linearGradient
        id={`${id}-ribbon`}
        x1="80"
        y1="180"
        x2="270"
        y2="470"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor={finish.light} />
        <stop offset="0.5" stopColor={finish.accent} />
        <stop offset="1" stopColor="var(--color-phone-glass)" />
      </linearGradient>
      <radialGradient id={`${id}-lens`}>
        <stop stopColor="var(--color-phone-sky)" />
        <stop offset="0.5" stopColor="var(--color-phone-horizon)" />
        <stop offset="1" stopColor="var(--color-phone-ground)" />
      </radialGradient>
      <filter
        id={`${id}-shadow`}
        x="-50%"
        y="-25%"
        width="200%"
        height="160%"
        colorInterpolationFilters="sRGB"
      >
        <feDropShadow
          dx="8"
          dy="24"
          stdDeviation="18"
          floodColor="var(--color-black)"
          floodOpacity="0.35"
        />
      </filter>
      <clipPath id={`${id}-display`}>
        <rect x="11" y="11" width="258" height="564" rx="39" />
      </clipPath>
    </defs>
  );
});
