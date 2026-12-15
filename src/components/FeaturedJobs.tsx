'use client';

import React from 'react';
import { ArrowRight, Briefcase, MapPin } from 'lucide-react';
import type { ContentStatus } from '../lib/cms/SiteContent';

const GRID = 'gsap-gallery-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4';

/** Card picture: the job's own photo, else its hiring poster (shown whole over a soft backdrop), else a branded tile. */
function CardImage({ photo, poster, title }: { photo?: string; poster?: string; title: string }) {
  if (photo) {
    return <img src={photo} alt={title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />;
  }
  if (poster) {
    return (
      <>
        <img src={poster} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-60" />
        <img src={poster} alt={`${title} hiring poster`} loading="lazy" className="relative w-full h-full object-contain group-hover:scale-105 transition-transform duration-500" />
      </>
    );
  }
  return (
    <div className="w-full h-full flex items-center justify-center bg-(--brand-dark) text-(--brand-turq)">
      <Briefcase className="w-9 h-9" />
    </div>
  );
}

/** "Active Overseas Opportunities" cards, built from the live job listings. */
export default function FeaturedJobs({ jobs, status, onOpenJobDetails }: { jobs: any[]; status: ContentStatus; onOpenJobDetails?: (job: any) => void }) {
  if (status === 'loading') {
    return (
      <div className={GRID} aria-busy="true" aria-label="Loading vacancies">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="rounded-2xl border border-slate-200 p-3 animate-pulse">
            <div className="rounded-xl aspect-[4/3] bg-slate-100 mb-3" />
            <div className="h-4 w-4/5 rounded bg-slate-100 mb-2" />
            <div className="h-3 w-1/2 rounded bg-slate-100 mb-6" />
            <div className="h-3 w-1/3 rounded bg-slate-100" />
          </div>
        ))}
      </div>
    );
  }

  if (status === 'error' || jobs.length === 0) {
    return (
      <p className="rounded-2xl border border-slate-200 bg-(--brand-bg) p-8 text-center text-sm text-[#697477]">
        {status === 'error' ? 'Vacancies could not be loaded right now. Please refresh the page.' : 'New vacancies will be announced here soon.'}
      </p>
    );
  }

  return (
    <div className={GRID}>
      {jobs.map((job) => (
        <button
          key={job.id}
          type="button"
          onClick={() => onOpenJobDetails?.(job)}
          className="gsap-gallery-card group text-left bg-white rounded-2xl border border-slate-200 hover:border-(--brand-teal)/50 hover:shadow-xl transition-all duration-300 p-3 flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal)"
        >
          <div>
            <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-slate-100 mb-3">
              <CardImage photo={job.image} poster={job.poster} title={job.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
              {job.industry && (
                <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-xs text-[10px] font-semibold text-white truncate max-w-[90%]">
                  {job.industry}
                </span>
              )}
            </div>

            <h4 className="text-sm font-bold text-(--brand-text) font-heading group-hover:text-(--brand-teal) transition-colors leading-snug line-clamp-2">
              {job.title}
            </h4>

            <div className="flex items-center gap-1 text-[11px] text-[#697477] mt-1">
              <MapPin className="w-3 h-3 text-(--brand-teal) shrink-0" />
              <span className="truncate">{job.location?.trim() || job.destinationCountry}</span>
            </div>
          </div>

          <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
            <span className="text-(--brand-teal) font-semibold">View Details</span>
            <span className="w-6 h-6 rounded-full bg-(--brand-bg) group-hover:bg-(--brand-teal) group-hover:text-white flex items-center justify-center transition-colors">
              <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </button>
      ))}
    </div>
  );
}
