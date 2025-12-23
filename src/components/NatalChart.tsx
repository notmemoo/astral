"use client";

import { useState, useMemo } from "react";
import {
  zodiacSigns,
  generateMockPlanetPositions,
  calculateAspects,
  convertToDraconic,
  type PlanetPosition,
  type AspectData,
} from "@/lib/astrology";

interface NatalChartProps {
  birthDate: string;
  birthTime: string | null;
  birthTimeUnknown: boolean;
}

export default function NatalChart({ birthDate, birthTime, birthTimeUnknown }: NatalChartProps) {
  const [chartType, setChartType] = useState<"tropical" | "draconic">("tropical");
  const [hoveredPlanet, setHoveredPlanet] = useState<string | null>(null);
  const [showAspects, setShowAspects] = useState(true);

  // Chart dimensions
  const size = 500;
  const center = size / 2;
  const outerRadius = size / 2 - 20;
  const zodiacRingWidth = 40;
  const planetRingRadius = outerRadius - zodiacRingWidth - 30;
  const innerRadius = planetRingRadius - 60;
  const aspectRadius = innerRadius - 10;

  // Generate planetary positions
  const tropicalPositions = useMemo(
    () => generateMockPlanetPositions(birthDate, birthTime),
    [birthDate, birthTime]
  );

  const draconicPositions = useMemo(
    () => convertToDraconic(tropicalPositions),
    [tropicalPositions]
  );

  const positions = chartType === "tropical" ? tropicalPositions : draconicPositions;
  const aspects = useMemo(() => calculateAspects(positions), [positions]);

  // Convert degree to x,y coordinates
  const degreeToCoord = (degree: number, radius: number) => {
    // Astrology charts start at 9 o'clock (Aries) and go counter-clockwise
    const adjustedDegree = 180 - degree;
    const radian = (adjustedDegree * Math.PI) / 180;
    return {
      x: center + radius * Math.cos(radian),
      y: center - radius * Math.sin(radian),
    };
  };

  // Get planet position avoiding overlaps (unused but available for future)
  const _getPlanetCoords = (position: PlanetPosition, index: number) => {
    // Check for conjunctions and offset slightly
    const closePlanets = positions.filter(
      (p, i) =>
        i < index &&
        Math.abs(p.totalDegree - position.totalDegree) < 10
    );
    const offset = closePlanets.length * 15;
    return degreeToCoord(position.totalDegree, planetRingRadius - offset);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Chart type toggle */}
      <div className="flex items-center justify-center gap-6 mb-8">
        <button
          onClick={() => setChartType("tropical")}
          className={`text-xs tracking-widest uppercase pb-1 border-b-2 transition-all duration-300 ${
            chartType === "tropical"
              ? "text-ivory-100 border-accent-gold"
              : "text-ivory-500 border-transparent hover:text-ivory-300"
          }`}
        >
          Tropical
        </button>
        <button
          onClick={() => setChartType("draconic")}
          className={`text-xs tracking-widest uppercase pb-1 border-b-2 transition-all duration-300 ${
            chartType === "draconic"
              ? "text-ivory-100 border-accent-gold"
              : "text-ivory-500 border-transparent hover:text-ivory-300"
          }`}
        >
          Draconic
        </button>
        <span className="text-ivory-600 mx-2">|</span>
        <button
          onClick={() => setShowAspects(!showAspects)}
          className={`text-xs tracking-widest uppercase transition-all duration-300 ${
            showAspects ? "text-ivory-300" : "text-ivory-600"
          }`}
        >
          {showAspects ? "Hide" : "Show"} Aspects
        </button>
      </div>

      {/* Chart */}
      <div className="relative">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="w-full h-auto"
          style={{ maxHeight: "70vh" }}
        >
          {/* Background */}
          <circle
            cx={center}
            cy={center}
            r={outerRadius}
            fill="#0a0a0a"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="1"
          />

          {/* Zodiac ring background */}
          <circle
            cx={center}
            cy={center}
            r={outerRadius}
            fill="none"
            stroke="rgba(201, 165, 92, 0.1)"
            strokeWidth={zodiacRingWidth}
          />

          {/* Zodiac sign divisions */}
          {zodiacSigns.map((sign, index) => {
            const startAngle = 180 - sign.startDegree;
            const endAngle = startAngle - 30;
            const startRad = (startAngle * Math.PI) / 180;
            const endRad = (endAngle * Math.PI) / 180;

            // Division lines
            const lineStart = degreeToCoord(sign.startDegree, outerRadius);
            const lineEnd = degreeToCoord(sign.startDegree, outerRadius - zodiacRingWidth);

            // Sign symbol position
            const symbolPos = degreeToCoord(sign.startDegree + 15, outerRadius - zodiacRingWidth / 2);

            // Element colors
            const elementColors: { [key: string]: string } = {
              fire: "rgba(239, 68, 68, 0.15)",
              earth: "rgba(34, 197, 94, 0.15)",
              air: "rgba(59, 130, 246, 0.15)",
              water: "rgba(139, 92, 246, 0.15)",
            };

            return (
              <g key={sign.name}>
                {/* Sign segment background */}
                <path
                  d={`
                    M ${center + (outerRadius) * Math.cos(startRad)} ${center - (outerRadius) * Math.sin(startRad)}
                    A ${outerRadius} ${outerRadius} 0 0 1 ${center + (outerRadius) * Math.cos(endRad)} ${center - (outerRadius) * Math.sin(endRad)}
                    L ${center + (outerRadius - zodiacRingWidth) * Math.cos(endRad)} ${center - (outerRadius - zodiacRingWidth) * Math.sin(endRad)}
                    A ${outerRadius - zodiacRingWidth} ${outerRadius - zodiacRingWidth} 0 0 0 ${center + (outerRadius - zodiacRingWidth) * Math.cos(startRad)} ${center - (outerRadius - zodiacRingWidth) * Math.sin(startRad)}
                    Z
                  `}
                  fill={elementColors[sign.element]}
                />

                {/* Division line */}
                <line
                  x1={lineStart.x}
                  y1={lineStart.y}
                  x2={lineEnd.x}
                  y2={lineEnd.y}
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="1"
                />

                {/* Sign symbol */}
                <text
                  x={symbolPos.x}
                  y={symbolPos.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="rgba(255,255,255,0.6)"
                  fontSize="16"
                  className="select-none"
                >
                  {sign.symbol}
                </text>
              </g>
            );
          })}

          {/* Inner circle (house area boundary) */}
          <circle
            cx={center}
            cy={center}
            r={outerRadius - zodiacRingWidth}
            fill="none"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
          />

          {/* Aspect lines */}
          {showAspects &&
            aspects.map((aspect, index) => {
              const planet1 = positions.find((p) => p.planet === aspect.planet1);
              const planet2 = positions.find((p) => p.planet === aspect.planet2);
              if (!planet1 || !planet2) return null;

              const pos1 = degreeToCoord(planet1.totalDegree, aspectRadius);
              const pos2 = degreeToCoord(planet2.totalDegree, aspectRadius);

              const isHighlighted =
                hoveredPlanet === aspect.planet1 || hoveredPlanet === aspect.planet2;

              return (
                <line
                  key={`aspect-${index}`}
                  x1={pos1.x}
                  y1={pos1.y}
                  x2={pos2.x}
                  y2={pos2.y}
                  stroke={aspect.color}
                  strokeWidth={isHighlighted ? 2 : 1}
                  strokeOpacity={isHighlighted ? 0.8 : 0.3}
                  strokeDasharray={aspect.aspectType === "Square" || aspect.aspectType === "Opposition" ? "4,4" : "none"}
                  className="transition-all duration-300"
                />
              );
            })}

          {/* Inner circle */}
          <circle
            cx={center}
            cy={center}
            r={innerRadius}
            fill="#0a0a0a"
            stroke="rgba(201, 165, 92, 0.2)"
            strokeWidth="1"
          />

          {/* Center point */}
          <circle
            cx={center}
            cy={center}
            r={4}
            fill="#C9A55C"
          />

          {/* Planets */}
          {positions.map((position, index) => {
            const coords = degreeToCoord(position.totalDegree, planetRingRadius);
            const isHovered = hoveredPlanet === position.planet;

            return (
              <g
                key={position.planet}
                onMouseEnter={() => setHoveredPlanet(position.planet)}
                onMouseLeave={() => setHoveredPlanet(null)}
                className="cursor-pointer"
              >
                {/* Planet glow on hover */}
                {isHovered && (
                  <circle
                    cx={coords.x}
                    cy={coords.y}
                    r={20}
                    fill={position.color}
                    fillOpacity={0.2}
                    className="animate-pulse"
                  />
                )}

                {/* Planet background */}
                <circle
                  cx={coords.x}
                  cy={coords.y}
                  r={14}
                  fill="#0a0a0a"
                  stroke={position.color}
                  strokeWidth={isHovered ? 2 : 1}
                  strokeOpacity={isHovered ? 1 : 0.5}
                  className="transition-all duration-300"
                />

                {/* Planet symbol */}
                <text
                  x={coords.x}
                  y={coords.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={position.color}
                  fontSize={isHovered ? "14" : "12"}
                  className="select-none transition-all duration-300"
                >
                  {position.symbol}
                </text>

                {/* Retrograde indicator */}
                {position.retrograde && (
                  <text
                    x={coords.x + 12}
                    y={coords.y - 10}
                    textAnchor="middle"
                    fill="#EF4444"
                    fontSize="8"
                    className="select-none"
                  >
                    R
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {/* Hovered planet info */}
        {hoveredPlanet && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-void-800 border border-ivory-500/20 px-4 py-2 text-center">
            {(() => {
              const planet = positions.find((p) => p.planet === hoveredPlanet);
              if (!planet) return null;
              return (
                <>
                  <p className="text-ivory-100 font-display text-lg">
                    {planet.planet} {planet.retrograde && <span className="text-red-400 text-sm">℞</span>}
                  </p>
                  <p className="text-ivory-400 text-sm">
                    {planet.degree}° {planet.sign}
                  </p>
                </>
              );
            })()}
          </div>
        )}
      </div>

      {/* Planet positions list */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {positions.slice(0, 10).map((position) => (
          <div
            key={position.planet}
            className={`p-3 border transition-all duration-300 cursor-pointer ${
              hoveredPlanet === position.planet
                ? "border-accent-gold/50 bg-accent-gold/5"
                : "border-ivory-500/10 hover:border-ivory-500/20"
            }`}
            onMouseEnter={() => setHoveredPlanet(position.planet)}
            onMouseLeave={() => setHoveredPlanet(null)}
          >
            <div className="flex items-center gap-2 mb-1">
              <span style={{ color: position.color }}>{position.symbol}</span>
              <span className="text-ivory-300 text-sm">{position.planet}</span>
              {position.retrograde && (
                <span className="text-red-400 text-xs">℞</span>
              )}
            </div>
            <p className="text-ivory-500 text-xs">
              {position.degree}° {position.sign} {position.signSymbol}
            </p>
          </div>
        ))}
      </div>

      {/* Aspects list */}
      {showAspects && aspects.length > 0 && (
        <div className="mt-8">
          <h3 className="text-xs tracking-widest uppercase text-ivory-500 mb-4">
            Major Aspects
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {aspects.slice(0, 9).map((aspect, index) => (
              <div
                key={index}
                className="flex items-center gap-2 text-sm text-ivory-400"
              >
                <span>{aspect.planet1}</span>
                <span style={{ color: aspect.color }}>{aspect.symbol}</span>
                <span>{aspect.planet2}</span>
                <span className="text-ivory-600 text-xs">({aspect.orb}°)</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Draconic explanation */}
      {chartType === "draconic" && (
        <div className="mt-8 p-4 border border-accent-gold/20 bg-accent-gold/5">
          <p className="text-xs tracking-widest uppercase text-accent-gold mb-2">
            Draconic Chart
          </p>
          <p className="text-ivory-400 text-sm leading-relaxed">
            Your Draconic chart shows your soul&apos;s blueprint — who you are on a spiritual level, 
            beyond your earthly personality. It&apos;s calculated by setting your North Node to 0° Aries 
            and adjusting all other planets accordingly.
          </p>
        </div>
      )}

      {/* Birth time warning */}
      {birthTimeUnknown && (
        <div className="mt-4 p-3 border border-ivory-500/10 text-center">
          <p className="text-ivory-500 text-xs">
            ⚠️ Without an exact birth time, the Moon position and houses are approximate.
          </p>
        </div>
      )}
    </div>
  );
}

