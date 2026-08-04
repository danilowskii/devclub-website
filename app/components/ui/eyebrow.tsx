import React from 'react';

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-color-border bg-color-surface px-4 py-1.5 mb-6">
      <span className="size-1.5 rounded-full bg-green-500" />
      <span className="text-caption font-heading uppercase tracking-widest text-color-foreground/60">
        {children}
      </span>
    </div>
  );
}
