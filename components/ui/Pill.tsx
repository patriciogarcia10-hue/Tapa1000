import React from 'react';

interface PillProps {
    children: React.ReactNode;
}

export function Pill({ children }: PillProps) {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full border text-sm bg-amber-50 border-amber-200">{children}</span>
  );
}
