import React from 'react';

export function Logo({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Kroma Logo"
    >
      <rect x="0.75" y="0.75" width="34.5" height="34.5" rx="9.25" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1.5" />
      <path
        d="M10.5 14.5V11.5C10.5 10.95 10.95 10.5 11.5 10.5H14.5"
        stroke="#18181B"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M21.5 10.5H24.5C25.05 10.5 25.5 10.95 25.5 11.5V14.5"
        stroke="#18181B"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M25.5 21.5V24.5C25.5 25.05 25.05 25.5 24.5 25.5H21.5"
        stroke="#18181B"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M14.5 25.5H11.5C10.95 25.5 10.5 25.05 10.5 24.5V21.5"
        stroke="#18181B"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <rect x="14.5" y="14.5" width="7" height="7" rx="2" fill="#18181B" />
    </svg>
  );
}
