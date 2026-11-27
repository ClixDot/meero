'use client';

import React, { useCallback, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

import GalleryLightbox from '../components/GalleryLightbox';
import { useSite, useVisible } from '../lib/cms/SiteContent';

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<any>(null);
  const page = useSite('galleryPage');
  const allItems = useVisible('gallery');
  const [filter, setFilter] = useState('All');

  // Only categories that actually have photos become filter chips.
  const categories = useMemo(
    () => (page.categories ?? []).filter((c) => allItems.some((i) => i.category === c)),
    [page.categories, allItems],
  );
  const activeFilter = filter === 'All' || categories.includes(filter) ? filter : 'All';
  const visibleItems = useMemo(
    () => (activeFilter === 'All' ? allItems : allItems.filter((i) => i.category === activeFilter)),
    [allItems, activeFilter],
  );

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const pick = (c: string) => { setFilter(c); setLightboxIndex(null); };

  return (
    <div className="min-h-screen bg-(--brand-dark)">

      {/* ========================================================
          DARK HERO BANNER
      ======================================================== */}
      <section className="relative pt-28 pb-32 md:pt-36 md:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={page.hero.image}
            alt={page.hero.imageAlt}
            className="w-full h-full object-cover filter brightness-[0.35] contrast-[1.1]"
            fetchPriority="high"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/75 to-black/65" />
        </div>

        <div className="max-w-[1560px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div className="max-w-3xl space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-heading leading-[1.1] sm:leading-tight break-words"
            >
              {page.hero.title} <span className="text-(--brand-turq)">{page.hero.highlight}</span>
            </motion.h1>
          </div>
        </div>
      </section>

      {/* ========================================================
          OVERLAPPING WHITE SHEET
      ======================================================== */}
      <section className="relative z-20 px-2.5 sm:px-6 lg:px-10 -mt-20 md:-mt-28 pb-20">
        <div className="max-w-[1560px] 2xl:max-w-[1680px] w-full mx-auto rounded-[24px] sm:rounded-[36px] md:rounded-[48px] lg:rounded-[52px] bg-white text-(--brand-text) p-4 sm:p-8 md:p-12 lg:p-16 shadow-2xl shadow-black/30 border border-slate-100 space-y-8">

          {/* Category filter */}
          {categories.length > 1 && (
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Photo categories">
              {['All', ...categories].map((c) => {
                const active = c === activeFilter;
                const count = c === 'All' ? allItems.length : allItems.filter((i) => i.category === c).length;
                return (
                  <button
                    key={c}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => pick(c)}
                    className={`inline-flex items-center gap-2 h-10 px-4 rounded-full border text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal) ${active ? 'bg-(--brand-teal) border-(--brand-teal) text-white shadow-md shadow-(--brand-teal)/25' : 'bg-white border-[#DCE6E4] text-[#4B5759] hover:border-(--brand-teal)/50 hover:text-(--brand-teal)'}`}
                  >
                    {c}
                    <span className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full ${active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>{count}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Photo Grid */}
          {visibleItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
              {visibleItems.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`View photo: ${item.title}`}
                  className="group text-left bg-white rounded-2xl border border-(--brand-teal)/20 hover:border-(--brand-teal)/50 shadow-[0_8px_24px_-14px_rgba(22,143,136,0.35)] hover:shadow-[0_22px_44px_-20px_rgba(22,143,136,0.45)] hover:-translate-y-1 transition-all duration-300 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-teal)"
                >
                  <div className="relative aspect-square overflow-hidden bg-slate-100">
                    <img
                      src={item.thumbnail || item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    {item.location && (
                      <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 max-w-[90%] px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-xs text-[11px] font-semibold text-white">
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span className="truncate">{item.location}</span>
                      </span>
                    )}
                  </div>
                  <div className="p-3.5 sm:p-4">
                    <h3 className="text-sm font-bold text-(--brand-text) font-heading group-hover:text-(--brand-teal) transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-[#697477] mt-1">
                      {item.category}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="p-8 sm:p-12 text-center rounded-2xl sm:rounded-3xl bg-(--brand-bg) border border-[#E5ECEA] max-w-2xl mx-auto">
              <p className="text-sm text-[#697477]">{page.emptyText}</p>
            </div>
          )}

        </div>
      </section>

      {lightboxIndex !== null && (
        <GalleryLightbox
          items={visibleItems}
          activeIndex={lightboxIndex}
          onChangeIndex={setLightboxIndex}
          onClose={closeLightbox}
        />
      )}

    </div>
  );
}
