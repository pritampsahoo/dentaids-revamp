"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Globe } from "lucide-react";

const GlobalFootprintMap = dynamic(
  () => import("@/components/GlobalFootprintMap"),
  {
    ssr: false,
    loading: () => (
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex min-h-[680px] flex-col items-center justify-center rounded-2xl border border-white/15 bg-[#071529] p-8 text-center">
            <Globe className="h-8 w-8 animate-pulse text-lime-brand" />
            <p className="mt-3 text-sm font-semibold text-white">
              Loading Interactive 26-Country Export Map...
            </p>
          </div>
        </div>
      </section>
    ),
  }
);

export default function LazyGlobalFootprintMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (shouldLoad) {
    return <GlobalFootprintMap />;
  }

  return (
    <div ref={containerRef}>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex min-h-[680px] flex-col items-center justify-center rounded-2xl border border-white/15 bg-[#071529] p-8 text-center">
            <Globe className="h-8 w-8 text-lime-brand" />
            <h2 className="mt-3 text-xl font-bold text-white">
              Interactive 26-Country Global Export Footprint
            </h2>
            <p className="mt-1.5 max-w-md text-xs text-slate-300">
              North America, Europe, Asia &amp; Oceania export routes from Noida SEZ.
            </p>
            <button
              type="button"
              onClick={() => setShouldLoad(true)}
              className="mt-4 rounded-md bg-teal-brand px-4 py-2 text-xs font-semibold text-white hover:bg-teal-dark"
            >
              Load Interactive 3D Map
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
