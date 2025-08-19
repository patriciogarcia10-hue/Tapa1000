import React from 'react';

interface CardProps {
    title?: string;
    children: React.ReactNode;
}

export function Card({ title, children }: CardProps) {
  return (
    <div className="bg-white/90 backdrop-blur rounded-2xl shadow-md p-5 md:p-6 border border-amber-200">
      {title && <h3 className="text-xl font-semibold mb-3">{title}</h3>}
      <div className="prose max-w-none">{children}</div>
    </div>
  );
}
