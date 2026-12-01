"use client";

import React from "react";

const announcementItems = [
  "100 organic",
  "Delivery all accross Pakistan",
  "Contact on 92 371 1327029",
];

export default function AnnouncementBar() {
  return (
    <div className="bg-primary overflow-x-hidden">
      <div
        className="flex flex-nowrap animate-[marquee-ltr_20s_linear_infinite] hover:[animation-play-state:paused]"
      >
        {announcementItems.map((item, i) => (
          <React.Fragment key={i}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-solid border-white/20 text-white/90 text-sm font-medium hover:bg-white/20 transition-colors">
              <span
                className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#0B552B] text-[10px] font-bold uppercase tracking-tighter"
                aria-hidden="true"
              >
                ✓
              </span>
              <span>{item}</span>
            </div>
            <div className="w-8" />
          </React.Fragment>
        ))}
        {/* Duplicate items for seamless looping */}
        {announcementItems.map((item, i) => (
          <React.Fragment key={`dup-${i}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-solid border-white/20 text-white/90 text-sm font-medium hover:bg-white/20 transition-colors">
              <span
                className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#0B552B] text-[10px] font-bold uppercase tracking-tighter"
                aria-hidden="true"
              >
                ✓
              </span>
              <span>{item}</span>
            </div>
            <div className="w-8" />
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
