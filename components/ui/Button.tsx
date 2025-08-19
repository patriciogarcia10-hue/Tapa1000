import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "success" | "danger";
  disabled?: boolean;
  active?: boolean;
}

export function Button({ children, onClick, variant = "primary", disabled = false, active = false }: ButtonProps) {
  const base = "px-4 py-2 rounded-xl text-sm font-semibold transition active:scale-[.98] disabled:opacity-50 disabled:cursor-not-allowed";
  const map = {
    primary: "bg-indigo-700 text-white hover:bg-indigo-800",
    ghost: "bg-white border border-gray-200 hover:bg-gray-50",
    success: "bg-emerald-600 text-white hover:bg-emerald-700",
    danger: "bg-rose-600 text-white hover:bg-rose-700",
  } as const;
  const style = `${base} ${map[variant]} ${active ? 'ring-2 ring-offset-2 ring-indigo-400' : ''}`;
  return (
    <button className={style} onClick={onClick} disabled={disabled}>{children}</button>
  );
}
