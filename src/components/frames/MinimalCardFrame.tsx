'use client';

import React from 'react';
import { FrameContent, FrameContentProps, getShadowStyle } from '@/components/canvas/FrameContent';

export function MinimalCardFrame(props: FrameContentProps) {
  const { state } = props;
  const { frame } = state;

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#0b0b0c]"
      style={{
        borderRadius: `${frame.cornerRadius}px`,
        boxShadow: getShadowStyle(frame.shadowStrength),
      }}
    >
      <FrameContent {...props} />
    </div>
  );
}
