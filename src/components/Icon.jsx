import React from 'react';

// Small line icons. They use the brand green.
export default function Icon({ kind }) {
  const LIME = '#8cc63f';
  const p = { fill: 'none', stroke: LIME, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    bolt: <path d="M13 3 5 13h6l-1 8 8-10h-6z" {...p} />,
    shield: (
      <>
        <path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z" {...p} />
        <path d="m9 12 2 2 4-4" {...p} />
      </>
    ),
    headset: (
      <>
        <path d="M5 14v-2a7 7 0 0 1 14 0v2" {...p} />
        <rect x="3.5" y="13" width="3.5" height="6" rx="1.5" {...p} />
        <rect x="17" y="13" width="3.5" height="6" rx="1.5" {...p} />
      </>
    ),
    pipe: <path d="M5 8h8a4 4 0 0 1 4 4v8M5 5v6M17 20h-4" {...p} />,
    plug: <path d="M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0zM12 16v5" {...p} />,
    snow: <path d="M12 3v18M4.5 7.500l15 9M19.5 7.500l-15 9" {...p} />,
    saw: <path d="m4 20 10-10 3 3L7 23M13 7l4-4 4 4-4 4z" {...p} />,
    window: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="1.5" {...p} />
        <path d="M12 4v16M4 12h16" {...p} />
      </>
    ),
    broom: <path d="M14 3l-4 8M7 11h8l2 10H5z" {...p} />,
    washer: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" {...p} />
        <circle cx="12" cy="13" r="4" {...p} />
        <path d="M8 6.500h2" {...p} />
      </>
    ),
    wrench: <path d="M14 6a4 4 0 0 0 5 5l-9 9a2.5 2.5 0 0 1-4-4l9-9a4 4 0 0 0-1-1z" {...p} />,
    roller: (
      <>
        <rect x="4" y="4" width="14" height="5" rx="1.5" {...p} />
        <path d="M18 6.500h2v5h-8v3M11 14.500h2V21h-2z" {...p} />
      </>
    ),
  };
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
      {paths[kind]}
    </svg>
  );
}
