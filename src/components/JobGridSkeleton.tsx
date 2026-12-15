import React from 'react';

/** Placeholder cards while the live vacancies load. */
export default function JobGridSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 pt-4" aria-busy="true" aria-label="Loading vacancies">
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-80 rounded-[20px] border border-slate-200 bg-slate-50 animate-pulse" />
      ))}
    </div>
  );
}
