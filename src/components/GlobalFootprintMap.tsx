"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  geoDistance,
  geoGraticule10,
  geoNaturalEarth1,
  geoOrthographic,
  geoPath,
} from "d3-geo";
import { feature } from "topojson-client";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import type { GeometryCollection, Topology } from "topojson-specification";
import worldAtlas from "world-atlas/countries-110m.json";
import {
  ArrowRight,
  Globe,
  Map as MapIcon,
  MapPin,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import {
  EXPORT_MARKETS,
  MARKET_BY_ISO,
  NOIDA_HUB_COORDS,
  REGION_VIEWS,
  type ExportMarket,
  type MarketRegion,
} from "@/data/exportMarkets";

type ViewMode = "globe" | "flat";

const WORLD_TOPOLOGY = worldAtlas as unknown as Topology<{
  countries: GeometryCollection;
}>;

const ALL_COUNTRIES: Feature<Geometry>[] = (
  feature(
    WORLD_TOPOLOGY,
    WORLD_TOPOLOGY.objects.countries
  ) as unknown as FeatureCollection<Geometry>
).features.filter((f) => String(f.id).padStart(3, "0") !== "010");

const GRATICULE = geoGraticule10();
const REGIONS: MarketRegion[] = [
  "All",
  "Europe",
  "Asia",
  "Oceania",
  "North America",
];

function normalizeId(id: string | number | undefined): string {
  return String(id ?? "").padStart(3, "0");
}

function shortestAngleDelta(from: number, to: number): number {
  let delta = to - from;
  while (delta > 180) delta -= 360;
  while (delta < -180) delta += 360;
  return delta;
}

export default function GlobalFootprintMap() {
  const [viewMode, setViewMode] = useState<ViewMode>("globe");
  const [activeRegion, setActiveRegion] = useState<MarketRegion>("All");
  const [selectedMarket, setSelectedMarket] = useState<ExportMarket>(
    EXPORT_MARKETS.find((m) => m.isHub) ?? EXPORT_MARKETS[0]
  );
  const [hoveredMarket, setHoveredMarket] = useState<ExportMarket | null>(null);
  // Idle-by-default keeps CPU at 0% on load for 85+ mobile Lighthouse;
  // globe animates smoothly on click, region switch, drag, or optional Spin toggle.
  const [autoRotate, setAutoRotate] = useState(false);
  const [rotation, setRotation] = useState<[number, number]>([-68, -24]);

  const sectionRef = useRef<HTMLElement | null>(null);
  const rafIdRef = useRef<number>(0);
  const lastTickRef = useRef<number>(0);
  const rotationRef = useRef<[number, number]>([-68, -24]);
  const targetRotationRef = useRef<[number, number] | null>(null);
  const isDraggingRef = useRef(false);
  const isHoveredRef = useRef(false);
  const isVisibleRef = useRef(true);
  const autoRotateRef = useRef(false);
  const viewModeRef = useRef<ViewMode>("globe");
  const dragStartRef = useRef<{
    x: number;
    y: number;
    rot: [number, number];
  } | null>(null);

  const startLoop = useCallback(() => {
    if (rafIdRef.current !== 0) return;

    const tick = (now: number) => {
      if (viewModeRef.current !== "globe") {
        rafIdRef.current = 0;
        return;
      }

      const target = targetRotationRef.current;

      if (target) {
        // Smooth ~30fps fly-to transition, stops automatically on arrival
        if (now - lastTickRef.current >= 32) {
          lastTickRef.current = now;
          const [curLon, curLat] = rotationRef.current;
          const dLon = shortestAngleDelta(curLon, target[0]);
          const dLat = target[1] - curLat;

          if (Math.abs(dLon) < 0.4 && Math.abs(dLat) < 0.4) {
            rotationRef.current = [target[0], target[1]];
            targetRotationRef.current = null;
            setRotation([target[0], target[1]]);
            if (!autoRotateRef.current) {
              rafIdRef.current = 0;
              return;
            }
          } else {
            rotationRef.current = [curLon + dLon * 0.18, curLat + dLat * 0.18];
            setRotation([rotationRef.current[0], rotationRef.current[1]]);
          }
        }
        rafIdRef.current = window.requestAnimationFrame(tick);
        return;
      }

      if (
        autoRotateRef.current &&
        isVisibleRef.current &&
        !isDraggingRef.current &&
        !isHoveredRef.current
      ) {
        // Throttled ~20fps gentle spin only when visible on screen
        if (now - lastTickRef.current >= 50) {
          lastTickRef.current = now;
          const nextLon = ((rotationRef.current[0] + 0.45 + 180) % 360) - 180;
          rotationRef.current = [nextLon, rotationRef.current[1]];
          setRotation([rotationRef.current[0], rotationRef.current[1]]);
        }
        rafIdRef.current = window.requestAnimationFrame(tick);
        return;
      }

      // Nothing needs animation — stop the loop completely (0% idle CPU)
      rafIdRef.current = 0;
    };

    rafIdRef.current = window.requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (autoRotate && viewMode === "globe") {
      startLoop();
    }
  }, [autoRotate, viewMode, startLoop]);

  useEffect(() => {
    viewModeRef.current = viewMode;
    if (viewMode === "flat" && rafIdRef.current !== 0) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = 0;
    }
  }, [viewMode]);

  // Pause spin automatically whenever the map scrolls off-screen
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting && autoRotateRef.current) {
          startLoop();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafIdRef.current !== 0) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
    };
  }, [startLoop]);

  const visibleMarkets = useMemo(() => {
    if (activeRegion === "All") return EXPORT_MARKETS;
    return EXPORT_MARKETS.filter((m) => m.region === activeRegion);
  }, [activeRegion]);

  const projection = useMemo(() => {
    if (viewMode === "globe") {
      return geoOrthographic()
        .scale(232)
        .translate([500, 250])
        .rotate([rotation[0], rotation[1], 0])
        .clipAngle(90);
    }
    return geoNaturalEarth1().scale(180).translate([500, 275]);
  }, [viewMode, rotation]);

  const pathGenerator = useMemo(
    () => geoPath().projection(projection),
    [projection]
  );

  function flyToCoords(coords: [number, number]) {
    const clampedLat = Math.max(-55, Math.min(55, coords[1]));
    targetRotationRef.current = [-coords[0], -clampedLat];
    startLoop();
  }

  function handleRegionSelect(region: MarketRegion) {
    setActiveRegion(region);
    const regionView = REGION_VIEWS[region];
    if (viewMode === "globe") {
      flyToCoords(regionView.center);
    }
    if (region !== "All") {
      const firstInRegion = EXPORT_MARKETS.find((m) => m.region === region);
      if (firstInRegion) setSelectedMarket(firstInRegion);
    }
  }

  function handleMarketSelect(market: ExportMarket) {
    setSelectedMarket(market);
    if (viewMode === "globe") {
      flyToCoords(market.coords);
    }
  }

  function handleReset() {
    setActiveRegion("All");
    const hub = EXPORT_MARKETS.find((m) => m.isHub) ?? EXPORT_MARKETS[0];
    setSelectedMarket(hub);
    setAutoRotate(false);
    flyToCoords(REGION_VIEWS.All.center);
  }

  function handlePointerDown(e: React.PointerEvent<SVGSVGElement>) {
    if (viewMode !== "globe") return;
    isDraggingRef.current = true;
    targetRotationRef.current = null;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      rot: [...rotationRef.current],
    };
  }

  function handlePointerMove(e: React.PointerEvent<SVGSVGElement>) {
    if (!isDraggingRef.current || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const nextLon = dragStartRef.current.rot[0] + dx * 0.32;
    const nextLat = Math.max(
      -65,
      Math.min(65, dragStartRef.current.rot[1] - dy * 0.32)
    );
    rotationRef.current = [nextLon, nextLat];
    setRotation([nextLon, nextLat]);
  }

  function handlePointerUp() {
    isDraggingRef.current = false;
    dragStartRef.current = null;
    if (autoRotateRef.current) startLoop();
  }

  function isPointVisible(coords: [number, number]): boolean {
    if (viewMode === "flat") return true;
    const center: [number, number] = [-rotation[0], -rotation[1]];
    return geoDistance(center, coords) < Math.PI / 2 - 0.04;
  }

  const displayedMarket = hoveredMarket ?? selectedMarket;
  const hubPoint = projection(NOIDA_HUB_COORDS);
  const selectedPoint = projection(displayedMarket.coords);

  return (
    <section ref={sectionRef} className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Header + Controls */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-lime-brand/40 bg-lime-brand/10 px-3 py-1 text-xs font-semibold tracking-wide text-lime-brand">
              <Globe className="h-3.5 w-3.5" />
              Interactive Global Export Footprint
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              26 Markets Across North America, Europe, Asia &amp; Oceania
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Drag the 3D globe, switch to the full-width flat world map, or
              select any highlighted country to explore Global Dent Aids&apos;
              verified export reach from our Noida SEZ manufacturing hub.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg border border-white/15 bg-navy-light p-1">
              <button
                type="button"
                onClick={() => setViewMode("globe")}
                className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  viewMode === "globe"
                    ? "bg-teal-brand text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <Globe className="h-3.5 w-3.5" />
                3D Globe
              </button>
              <button
                type="button"
                onClick={() => setViewMode("flat")}
                className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  viewMode === "flat"
                    ? "bg-teal-brand text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <MapIcon className="h-3.5 w-3.5" />
                Flat Map
              </button>
            </div>

            {viewMode === "globe" && (
              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-navy-light px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-lime-brand/60 hover:text-white"
                aria-label={
                  autoRotate ? "Pause globe rotation" : "Auto-spin globe"
                }
              >
                {autoRotate ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-lime-brand" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-lime-brand" />
                    Auto-Spin
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-navy-light px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-teal-brand hover:text-white"
              aria-label="Reset map view"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Region Filter Tabs */}
        <div className="mt-7 flex flex-wrap gap-2">
          {REGIONS.map((region) => (
            <button
              key={region}
              type="button"
              onClick={() => handleRegionSelect(region)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                activeRegion === region
                  ? "bg-lime-brand text-navy"
                  : "border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
              }`}
            >
              {REGION_VIEWS[region].label}
            </button>
          ))}
        </div>

        {/* Full-Width Map Stage */}
        <div className="relative mt-6 overflow-hidden rounded-2xl border border-white/15 bg-[#071529] p-3 sm:p-5">
          <div className="pointer-events-none absolute left-4 top-4 z-10 flex flex-wrap items-center gap-3 rounded-lg border border-white/10 bg-navy/85 px-3 py-1.5 text-[11px] text-slate-200 backdrop-blur">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-lime-brand" />
              Noida SEZ Hub
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#00A8B8]" />
              Active Markets (25)
            </span>
            {viewMode === "globe" && (
              <span className="hidden text-slate-400 sm:inline">
                • Drag to rotate or click any country
              </span>
            )}
          </div>

          <div className="pointer-events-none absolute bottom-4 left-4 z-10 hidden items-center gap-2 rounded-lg border border-white/15 bg-navy/90 px-3.5 py-2 text-xs backdrop-blur sm:flex">
            <MapPin className="h-4 w-4 text-lime-brand" />
            <span className="font-bold text-white">{displayedMarket.name}</span>
            <span className="text-slate-400">•</span>
            <span className="text-[#5CE1EE]">{displayedMarket.roleLabel}</span>
          </div>

          <svg
            viewBox="0 0 1000 500"
            role="img"
            aria-label="Interactive global export footprint map of Global Dent Aids Pvt. Ltd. highlighting 26 verified markets"
            suppressHydrationWarning
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onMouseEnter={() => {
              isHoveredRef.current = true;
            }}
            onMouseLeave={() => {
              isHoveredRef.current = false;
              setHoveredMarket(null);
              if (autoRotateRef.current) startLoop();
            }}
            className={`mx-auto h-auto max-h-[580px] w-full select-none ${
              viewMode === "globe"
                ? "cursor-grab touch-none active:cursor-grabbing"
                : ""
            }`}
          >
            <defs>
              <radialGradient id="oceanGlow" cx="45%" cy="38%" r="60%">
                <stop offset="0%" stopColor="#163864" />
                <stop offset="70%" stopColor="#0C213E" />
                <stop offset="100%" stopColor="#071529" />
              </radialGradient>
            </defs>

            {viewMode === "globe" && (
              <circle
                cx={500}
                cy={250}
                r={232}
                fill="url(#oceanGlow)"
                stroke="#008B9A"
                strokeOpacity={0.5}
                strokeWidth={1.75}
              />
            )}

            <path
              d={pathGenerator(GRATICULE) ?? ""}
              fill="none"
              stroke="#ffffff"
              strokeOpacity={0.08}
              strokeWidth={0.65}
            />

            <g>
              {ALL_COUNTRIES.map((country, idx) => {
                const iso = normalizeId(country.id);
                const market = MARKET_BY_ISO[iso];
                const isHighlighted =
                  Boolean(market) &&
                  (activeRegion === "All" || market.region === activeRegion);
                const isSelected =
                  market?.isoNumeric === displayedMarket.isoNumeric;
                const isHub = Boolean(market?.isHub);

                let fill = "#1A304E";
                if (isHub) {
                  fill = "#8DC63F";
                } else if (isSelected) {
                  fill = "#A6E24E";
                } else if (isHighlighted) {
                  fill = "#00A8B8";
                } else if (market) {
                  fill = "#0F5E6D";
                }

                const d = pathGenerator(country);
                if (!d) return null;

                return (
                  <path
                    key={`${iso}-${idx}`}
                    d={d}
                    fill={fill}
                    stroke="#071529"
                    strokeWidth={isSelected ? 1.3 : 0.6}
                    className={
                      market
                        ? "cursor-pointer transition-colors duration-200 hover:brightness-110"
                        : ""
                    }
                    onMouseEnter={() => {
                      if (market) setHoveredMarket(market);
                    }}
                    onMouseLeave={() => {
                      if (market) setHoveredMarket(null);
                    }}
                    onClick={() => {
                      if (market) handleMarketSelect(market);
                    }}
                  >
                    {market && (
                      <title>{`${market.name} — ${market.roleLabel}`}</title>
                    )}
                  </path>
                );
              })}
            </g>

            {/* Export Trade Arcs — animate only the focused route to avoid heavy GPU repaints */}
            <g pointerEvents="none">
              {visibleMarkets
                .filter((m) => !m.isHub)
                .map((market) => {
                  const isFocused =
                    market.isoNumeric === displayedMarket.isoNumeric;
                  const arcFeature: Feature<Geometry> = {
                    type: "Feature",
                    properties: {},
                    geometry: {
                      type: "LineString",
                      coordinates: [NOIDA_HUB_COORDS, market.coords],
                    },
                  };
                  const d = pathGenerator(arcFeature);
                  if (!d) return null;

                  return (
                    <path
                      key={`arc-${market.isoNumeric}`}
                      d={d}
                      fill="none"
                      stroke={isFocused ? "#8DC63F" : "#4DD9E8"}
                      strokeOpacity={isFocused ? 0.95 : 0.35}
                      strokeWidth={isFocused ? 2.4 : 1}
                      strokeDasharray={isFocused ? "6 4" : undefined}
                      className={isFocused ? "animate-trade-arc" : undefined}
                    />
                  );
                })}
            </g>

            {hubPoint && isPointVisible(NOIDA_HUB_COORDS) && (
              <g pointerEvents="none">
                <circle
                  cx={hubPoint[0]}
                  cy={hubPoint[1]}
                  r={11}
                  fill="#8DC63F"
                  fillOpacity={0.28}
                />
                <circle
                  cx={hubPoint[0]}
                  cy={hubPoint[1]}
                  r={4.8}
                  fill="#8DC63F"
                  stroke="#0B1F3A"
                  strokeWidth={1.6}
                />
              </g>
            )}

            {selectedPoint &&
              !displayedMarket.isHub &&
              isPointVisible(displayedMarket.coords) && (
                <g pointerEvents="none">
                  <circle
                    cx={selectedPoint[0]}
                    cy={selectedPoint[1]}
                    r={8.5}
                    fill="#ffffff"
                    fillOpacity={0.22}
                  />
                  <circle
                    cx={selectedPoint[0]}
                    cy={selectedPoint[1]}
                    r={4}
                    fill="#ffffff"
                    stroke="#006B77"
                    strokeWidth={1.6}
                  />
                </g>
              )}
          </svg>
        </div>

        {/* Bottom Command Bar */}
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/15 bg-navy-light/70 p-5 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-teal-brand/20 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#5CE1EE]">
                  {displayedMarket.region}
                </span>
                <span className="text-[11px] text-slate-400">
                  Source: dentaids.com
                </span>
              </div>

              <div className="mt-3 flex items-center gap-2">
                <MapPin className="h-5 w-5 shrink-0 text-lime-brand" />
                <h3 className="text-xl font-bold text-white">
                  {displayedMarket.name}
                </h3>
              </div>
              <p className="mt-1 text-xs font-medium text-lime-brand">
                {displayedMarket.roleLabel}
              </p>

              <p className="mt-3 text-xs leading-relaxed text-slate-200">
                Supplied from 3 export-oriented plants in Noida SEZ (Phase II)
                with 1.5M/day interdental brush capacity and FSC™ birch-wood
                eco-friendly options upon request.
              </p>
            </div>

            <Link
              href={`/contact?market=${encodeURIComponent(displayedMarket.name)}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-teal-brand px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-teal-dark"
            >
              Request OEM Samples for {displayedMarket.name}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-2xl border border-white/15 bg-navy-light/70 p-5 lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
              Click Any Verified Export Market ({visibleMarkets.length})
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {visibleMarkets.map((market) => {
                const active = market.isoNumeric === selectedMarket.isoNumeric;
                return (
                  <button
                    key={market.isoNumeric}
                    type="button"
                    onClick={() => handleMarketSelect(market)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "bg-lime-brand font-semibold text-navy"
                        : "bg-white/10 text-slate-200 hover:bg-teal-brand/40 hover:text-white"
                    }`}
                  >
                    {market.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
