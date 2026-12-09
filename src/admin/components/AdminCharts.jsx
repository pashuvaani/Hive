import React, { useState } from 'react';
import { motion } from 'framer-motion';

export function DailyTrendsChart({ data = [] }) {
  const [hoverIdx, setHoverIdx] = useState(null);

  const width = 680;
  const height = 220;
  const padLeft = 36;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 30;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const maxRaw = Math.max(1, ...data.map((d) => d.count || 0));
  const step = Math.max(1, Math.ceil(maxRaw / 4));
  const yMax = step * 4;
  const yTicks = [0, step, step * 2, step * 3, yMax];

  const points = data.map((d, i) => {
    const x =
      data.length <= 1
        ? padLeft + innerW / 2
        : padLeft + (i / (data.length - 1)) * innerW;
    const y = padTop + innerH - ((d.count || 0) / yMax) * innerH;
    return { ...d, x, y, index: i };
  });

  const linePath =
    points.length > 0
      ? points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
      : '';

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} Z`
      : '';

  // Choose up to ~6 evenly spaced X-axis labels
  const labelIndices = new Set();
  if (points.length <= 7) {
    points.forEach((_, idx) => labelIndices.add(idx));
  } else {
    const stepIdx = Math.ceil((points.length - 1) / 5);
    for (let i = 0; i < points.length; i += stepIdx) labelIndices.add(i);
    labelIndices.add(points.length - 1);
  }

  const activePoint = hoverIdx !== null ? points[hoverIdx] : null;

  return (
    <div className="relative w-full select-none">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-[220px] overflow-visible"
        onMouseLeave={() => setHoverIdx(null)}
      >
        <defs>
          <linearGradient id="hiveTrendAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284C7" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Horizontal Gridlines & Y Ticks */}
        {yTicks.map((tick) => {
          const y = padTop + innerH - (tick / yMax) * innerH;
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="#E2E8F0"
                strokeWidth="1"
                strokeDasharray={tick === 0 ? undefined : '3 4'}
              />
              <text
                x={padLeft - 10}
                y={y + 3}
                textAnchor="end"
                className="fill-slate-400 text-[10px] font-medium"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {/* Area Fill */}
        {areaPath && (
          <motion.path
            d={areaPath}
            fill="url(#hiveTrendAreaGrad)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          />
        )}

        {/* Line Stroke */}
        {linePath && (
          <motion.path
            d={linePath}
            fill="none"
            stroke="#2563EB"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          />
        )}

        {/* Hover Vertical Guide */}
        {activePoint && (
          <line
            x1={activePoint.x}
            y1={padTop}
            x2={activePoint.x}
            y2={padTop + innerH}
            stroke="#0284C7"
            strokeOpacity="0.3"
            strokeDasharray="3 3"
          />
        )}

        {/* Data Points & Hit Targets */}
        {points.map((pt, i) => {
          const isHovered = hoverIdx === i;
          return (
            <g key={pt.date || i}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isHovered ? 5 : 3.2}
                fill="#FFFFFF"
                stroke="#2563EB"
                strokeWidth={isHovered ? 2.5 : 1.8}
                className="transition-all duration-150"
              />
              <rect
                x={pt.x - (innerW / Math.max(points.length, 1)) / 2}
                y={padTop}
                width={Math.max(18, innerW / Math.max(points.length, 1))}
                height={innerH + 10}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoverIdx(i)}
              />
            </g>
          );
        })}

        {/* X Axis Labels */}
        {points.map((pt, i) =>
          labelIndices.has(i) ? (
            <text
              key={`lbl-${pt.date || i}`}
              x={pt.x}
              y={height - 6}
              textAnchor="middle"
              className="fill-slate-400 text-[10px] font-medium"
            >
              {pt.label}
            </text>
          ) : null
        )}
      </svg>

      {/* Floating Tooltip */}
      {activePoint && (
        <div
          className="pointer-events-none absolute -top-1 -translate-x-1/2 px-2.5 py-1.5 rounded-xl bg-slate-900 text-white text-[11px] font-medium shadow-lg whitespace-nowrap z-20"
          style={{
            left: `${(activePoint.x / width) * 100}%`,
          }}
        >
          <span className="text-slate-300 mr-1.5">{activePoint.label}:</span>
          <span className="font-bold text-white">{activePoint.count}</span>
          <span className="text-slate-300 ml-1">
            {activePoint.count === 1 ? 'team' : 'teams'}
          </span>
        </div>
      )}
    </div>
  );
}

export function StatusDonutChart({
  total = 0,
  segments = [],
  centerSubtitle = 'registrations',
}) {
  const size = 152;
  const strokeWidth = 17;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const safeTotal = segments.reduce((acc, s) => acc + (s.value || 0), 0);

  let cumulative = 0;
  const computedSegments = segments.map((seg) => {
    const fraction = safeTotal > 0 ? (seg.value || 0) / safeTotal : 0;
    const dash = fraction * circumference;
    const offset = -cumulative * circumference;
    cumulative += fraction;
    return {
      ...seg,
      dash,
      offset,
    };
  });

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-[152px] h-[152px] flex items-center justify-center my-2">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
        >
          {/* Base Ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="#EEF2F7"
            strokeWidth={strokeWidth}
          />
          {safeTotal > 0 &&
            computedSegments.map((seg) =>
              seg.dash > 0 ? (
                <motion.circle
                  key={seg.label}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="transparent"
                  stroke={seg.color}
                  strokeWidth={strokeWidth}
                  strokeDasharray={`${seg.dash} ${circumference}`}
                  strokeDashoffset={seg.offset}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                />
              ) : null
            )}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-[26px] font-extrabold text-slate-900 leading-none font-display">
            {total}
          </span>
          <span className="text-[11px] text-slate-400 font-medium mt-1">
            {centerSubtitle}
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="w-full space-y-2 mt-4">
        {segments.map((seg) => (
          <div
            key={seg.label}
            className="flex items-center justify-between text-[12.5px]"
          >
            <div className="flex items-center gap-2 text-slate-600 font-medium">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: seg.color }}
              />
              <span>{seg.label}</span>
            </div>
            <div className="font-semibold text-slate-900 tabular-nums">
              {seg.value}{' '}
              <span className="text-slate-400 font-medium">({seg.pct}%)</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
