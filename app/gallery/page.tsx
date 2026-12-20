'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Camera, X, Maximize2, ShieldCheck } from 'lucide-react';
import { galleryData, GalleryItem } from '@/lib/portfolio-data';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Classroom' | 'Campus' | 'Teamwork' | 'Artefacts'>('All');
  const [activeModalItem, setActiveModalItem] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Classroom', 'Campus', 'Teamwork', 'Artefacts'] as const;

  const filteredItems = selectedCategory === 'All'
    ? galleryData
    : galleryData.filter((item) => item.category === selectedCategory);

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
      {/* Header */}
      <div className="border-b border-[#E5DFD3] pb-8 space-y-2">
        <div className="flex items-center gap-2 text-[11px] font-mono font-semibold text-[#A67C37] uppercase tracking-widest">
          <Camera className="w-4 h-4" />
          <span>Experiential Visual Archive</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#14191F] tracking-tight">
          Classroom &amp; Campus Gallery
        </h1>
        <p className="text-sm sm:text-base text-[#47505B] max-w-2xl leading-relaxed">
          Documentary moments from impromptu speaking labs, case presentations, campus grounds, and peer collaboration during Semester 1 MBA.
        </p>
      </div>

      {/* Privacy Notice */}
      <div className="bg-white border border-[#E5DFD3] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-2xs">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#1E6B52] shrink-0" />
          <span className="text-[#47505B]">
            Ethics &amp; Copyright: Images respect classmate privacy, institutional protocols, and licensed public photography.
          </span>
        </div>
        <span className="font-mono font-semibold text-[#16423C]">
          Curated Archive
        </span>
      </div>

      {/* Filter Bar */}
      <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F3EFE6] border border-[#E5DFD3] rounded-full">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-all ${
              selectedCategory === cat
                ? 'bg-[#102522] text-[#FAF8F4] shadow-xs'
                : 'text-[#47505B] hover:text-[#14191F]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group bg-white border border-[#E5DFD3] rounded-2xl overflow-hidden shadow-xs hover:border-[#A67C37] hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div
                className="relative aspect-4/3 bg-[#F3EFE6] overflow-hidden cursor-pointer"
                onClick={() => setActiveModalItem(item)}
              >
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-[#102522]/0 group-hover:bg-[#102522]/25 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="p-2.5 bg-[#FAF8F4]/95 text-[#14191F] rounded-full shadow-md">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                <div className="absolute top-3 left-3 px-2.5 py-0.5 bg-[#102522]/90 border border-[#D4AF6A]/40 text-[#D4AF6A] text-[10px] font-mono rounded-full">
                  {item.category}
                </div>
              </div>

              <div className="p-6 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#6E7782]">
                  <span>{item.context}</span>
                  <span>{item.date}</span>
                </div>
                <h3 className="font-serif text-lg font-semibold text-[#14191F] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-[#47505B] leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </div>

            <div className="px-6 pb-5">
              <button
                type="button"
                onClick={() => setActiveModalItem(item)}
                className="text-xs font-semibold text-[#16423C] hover:text-[#A67C37] inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Enlarge View</span>
                <Maximize2 className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeModalItem && (
        <div
          className="fixed inset-0 z-50 bg-[#102522]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveModalItem(null)}
        >
          <div
            className="bg-white border border-[#D4AF6A]/35 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-16/10 bg-[#102522]">
              <Image
                src={activeModalItem.imageUrl}
                alt={activeModalItem.title}
                fill
                className="object-contain"
                referrerPolicy="no-referrer"
              />
              <button
                type="button"
                onClick={() => setActiveModalItem(null)}
                className="absolute top-4 right-4 p-2 bg-[#102522]/80 hover:bg-[#102522] text-[#FAF8F4] border border-white/20 rounded-full transition-colors"
                aria-label="Close Enlarged View"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-2">
              <div className="flex items-center gap-2 text-[11px] font-mono text-[#6E7782]">
                <span className="font-semibold text-[#A67C37] uppercase">{activeModalItem.category}</span>
                <span>·</span>
                <span>{activeModalItem.context}</span>
                <span>·</span>
                <span>{activeModalItem.date}</span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#14191F]">
                {activeModalItem.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#47505B] leading-relaxed">
                {activeModalItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
