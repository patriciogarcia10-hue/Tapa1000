import React, { useState } from 'react';

interface ToggleTipProps {
    label: string;
    children: React.ReactNode;
}

export function ToggleTip({ label, children }: ToggleTipProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className="my-2">
      <button className="text-indigo-800 underline" onClick={() => setOpen(!open)}>{open ? "Ocultar" : "Ver"} {label}</button>
      {open && <div className="mt-2 p-3 rounded-xl bg-indigo-50/70 border border-indigo-100">{children}</div>}
    </div>
  );
}
