import type { ReactNode } from "react";

const shapes: Record<string, ReactNode> = {
  house: (
    <>
      <path d="m3 11 9-7 9 7M5 10v10h14V10M10 20v-6h4v6" />
      <path d="M12 9.5h.01" />
    </>
  ),
  arrow: (
    <>
      <path d="M3.5 12h16M13 5.5l6.5 6.5L13 18.5" />
    </>
  ),
  left: <path d="M20.5 12h-16M11 5.5 4.5 12l6.5 6.5" />,
  diagonal: <path d="M6 18 18 6M7 6h11v11" />,
  pin: (
    <>
      <path d="M20 10c0 5-8 10.5-8 10.5S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  bed: (
    <>
      <path d="M3 18v-7m18 7v-7M3 16h18M5 11V6h14v5M3 11h18M7 11V9h4v2m2 0V9h4v2" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="7.5" r="3" />
      <path d="M3 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m1-15a3 3 0 0 1 0 6m1 3a4 4 0 0 1 4 4v2" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="8" r="4" />
      <path d="m11 11 9 9m-3-3 2-2m-4 0 2-2" />
    </>
  ),
  kitchen: (
    <>
      <path d="M4 11h16v2a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6v-2Zm0 2H2m18 0h2M9 7c-1.5-1.5 1-2 0-4m6 4c-1.5-1.5 1-2 0-4" />
    </>
  ),
  wifi: (
    <>
      <path d="M2.5 8.5a15 15 0 0 1 19 0M5.5 12a10 10 0 0 1 13 0M9 15.5a5 5 0 0 1 6 0" />
      <circle cx="12" cy="19" r=".7" />
    </>
  ),
  car: (
    <>
      <path d="m5 11 2-5h10l2 5m-14 0h14a2 2 0 0 1 2 2v5H3v-5a2 2 0 0 1 2-2Zm0 7v2m14-2v2M6.5 14.5h1m9 0h1" />
    </>
  ),
  sofa: (
    <path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3m-14 0a2 2 0 0 0-3 2v4h20v-4a2 2 0 0 0-4 0v1H6v-1a2 2 0 0 0-1-2Zm0 6v2m14-2v2" />
  ),
  check: <path d="m5 12 4 4L19 6" />,
  expand: <path d="M13 5h6v6M19 5l-6 6M11 19H5v-6m0 6 6-6" />,
  chat: (
    <>
      <path d="M20.5 11.5a8.5 8.5 0 0 1-12.2 7.6L4 20l1-4.1a8.5 8.5 0 1 1 15.5-4.4Z" />
      <path d="M9 8.3c-.7.6-.4 2.7 1.5 4.5s3.6 1.9 4.2 1.1l.5-.7-2.1-1-.7.7a6 6 0 0 1-2.3-2.3l.6-.7-.9-2.1Z" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <ellipse cx="12" cy="12" rx="3.6" ry="8.5" />
      <path d="M4 12h16" />
    </>
  ),
};

export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {shapes[name]}
    </svg>
  );
}
