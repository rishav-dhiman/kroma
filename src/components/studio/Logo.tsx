import React from 'react';

export function Logo({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/icon.svg"
      alt="Kroma Logo"
      className={`${className} rounded-lg object-contain`}
    />
  );
}
