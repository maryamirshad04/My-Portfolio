// "Corner Store" icon set: 24px grid, 1.75 stroke, round caps/joins.
// Drawn for this portfolio and used throughout it.
const P = {
  cart: <><path d="M3 4h2l2.2 10.2a1 1 0 0 0 1 .8h8.6a1 1 0 0 0 1-.8L20 7H6.2" /><circle cx="9" cy="19" r="1.4" /><circle cx="17" cy="19" r="1.4" /></>,
  mirror: <><circle cx="12" cy="9" r="6" /><path d="M12 15v6M9 21h6M9.2 7.2a3.4 3.4 0 0 1 2.4-1.6" /></>,
  cctv: <><path d="M4 6.5 16 4l1.5 6-12 2.5z" /><path d="M9.5 11.8 10.5 16H5M17 7.5l3-1v5l-3-.6" /><circle cx="7" cy="8.6" r=".6" /></>,
  polaroid: <><rect x="4" y="3" width="16" height="18" rx="1" /><rect x="6.5" y="5.5" width="11" height="10" /><path d="m7 15 3.5-4 2.5 2.5 1.5-1.5 3 3" /></>,
  poster: <><rect x="5" y="4" width="14" height="17" rx=".5" /><path d="M7 3.2h3M14 3.2h3M8.5 16h7M9.5 18.5h5" /><path d="m12 7 1.1 2.3 2.4.3-1.8 1.6.5 2.4-2.2-1.2-2.2 1.2.5-2.4-1.8-1.6 2.4-.3z" /></>,
  mug: <><path d="M5 8h11v8a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" /><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16M8.5 2.8c-.8 1 .8 2 0 3M12.5 2.8c-.8 1 .8 2 0 3" /></>,
  laptop: <><rect x="4" y="5" width="16" height="11" rx="1" /><path d="M2 19h20M9 9l-2 1.5L9 12M15 9l2 1.5L15 12M12.8 8.5l-1.6 4" /></>,
  sketchbook: <><rect x="5.5" y="3" width="14" height="18" rx="1" /><path d="M3.5 6.5h3M3.5 10h3M3.5 13.5h3M3.5 17h3M10.5 15.5l5-5 1.5 1.5-5 5h-1.5z" /></>,
  controller: <><path d="M6.5 8h11a4 4 0 0 1 3.9 4.9l-.9 3.6A2.4 2.4 0 0 1 16.4 17.6L14.8 16H9.2l-1.6 1.6a2.4 2.4 0 0 1-4.1-1.1l-.9-3.6A4 4 0 0 1 6.5 8z" /><path d="M8 10.8v3M6.5 12.3h3" /><circle cx="15.5" cy="11.5" r=".7" /><circle cx="17.3" cy="13.3" r=".7" /></>,
  cat: <><path d="M4.5 19.5V8l3.5 3h8l3.5-3v11.5a.5.5 0 0 1-.5.5H5a.5.5 0 0 1-.5-.5z" /><circle cx="9.3" cy="14.5" r=".8" /><circle cx="14.7" cy="14.5" r=".8" /><path d="m11.2 16.8.8.7.8-.7" /></>,
  plant: <><path d="M7 14h10l-1.5 7h-7zM12 14V7.5" /><path d="M12 10C9 10 7 8 7 5c3 0 5 2 5 5zM12 11.5c3 0 5-2 5-5-3 0-5 2-5 5z" /></>,
  door: <><path d="M6 21V3h12v18M3 21h18" /><circle cx="15" cy="12" r=".9" /><path d="M9 6.5h6v4H9z" /></>,
  ticket: <><path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z" /><path d="M14.5 7.5v1.5M14.5 11.2v1.6M14.5 15v1.5" /></>,
  lock: <><rect x="5" y="10.5" width="14" height="10.5" rx="2" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v2.5" /><circle cx="12" cy="14.2" r=".8" /></>,
  heart: <path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z" />,
  leaf: <path d="M4.5 19.5c0-8.5 5.5-15 15-15 0 9.5-6.5 15-15 15zM4.5 19.5l9-9" />,
  sparkle: <path d="M12 3.5 13.6 10.4 20.5 12 13.6 13.6 12 20.5 10.4 13.6 3.5 12 10.4 10.4z" />,
  brush: <><path d="M14.5 4.5 19.5 9.5 11 18 6 13z" /><path d="M6 13c-2 0-3 1.5-3 3.5S2.5 20 2.5 20s3.5.5 5.5-1.5S8 15 8 15" /></>,
  palette: <><path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.4 0 2-1 2-2s-.8-1.5-.8-2.5 1-1.8 2.3-1.8h2a3 3 0 0 0 3-3c0-4.3-3.8-7.7-8.5-7.7z" /><circle cx="7.8" cy="11" r=".9" /><circle cx="10" cy="7.3" r=".9" /><circle cx="14.6" cy="7.6" r=".9" /></>,
  type: <path d="M5 7V5h14v2M12 5v14M9 19h6" />,
  grid: <><rect x="4" y="4" width="7" height="7" rx="1" /><rect x="13" y="4" width="7" height="7" rx="1" /><rect x="4" y="13" width="7" height="7" rx="1" /><rect x="13" y="13" width="7" height="7" rx="1" /></>,
  slides: <><rect x="3" y="4" width="18" height="12" rx="1" /><path d="M12 16v4M8 20h8M7 8h6M7 11h4" /></>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m3.5 6 8.5 7 8.5-7" /></>,
};

export const ICON_NAMES = Object.keys(P);

export default function Icon({ name, size = 24, className = "", strokeWidth = 1.75, title }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      {P[name]}
    </svg>
  );
}
