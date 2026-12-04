"use client";

import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  className?: string;
  appName: string;
}

export const Button = ({ children, className, appName }: ButtonProps) => {
  return (
    <button
      className={`ui:rounded-full ui:border ui:border-neutral-300 ui:px-5 ui:py-3 ui:font-medium ui:transition-colors ui:hover:bg-neutral-100 ui:dark:border-neutral-700 ui:dark:hover:bg-neutral-800 ${className ?? ""}`}
      onClick={() => alert(`Hello from your ${appName} app!`)}
    >
      {children}
    </button>
  );
};
