import React, { useState } from 'react';
import { motion } from 'framer-motion';

function buildSmoothPath(points) {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    const minY = Math.min(p1.y, p2.y);
    const maxY = Math.max(p1.y, p2.y);
    const clampedCp1y = Math.max(minY, Math.min(maxY, cp1y));
    const clampedCp2y = Math.max(minY, Math.min(maxY, cp2y));

    d += ` C ${cp1x.toFixed(1)} ${clampedCp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${clampedCp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

export function DailyTrendsChart({ data = [], heightPx = 210 }) {
  const [hoverIdx, setHoverIdx] = useState(null);

  const width = 680;
  const height = heightPx;
  const padLeft = 32;
  const padRight = 14;
  const padTop = 18;
  const padBottom = 26;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const hasData = Array.isArray(data) && data.length > 0;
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

  const linePath = buildSmoothPath(points);
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} Z`
      : '';

  const labelIndices = new Set();
  if (points.length <= 7) {
    points.forEach((_, idx) => labelIndices.add(idx));
  } else {
    const stepIdx = Math.ceil((points.length - 1) / 5);
    for (let i = 0; i < points.length; i += stepIdx) labelIndices.add(i);
    labelIndices.add(points.length - 1);
  }

  const activePoint = hoverIdx !== null ? points[hoverIdx] : null;
  const tooltipLeftPct = activePoint
    ? Math.min(90, Math.max(10, (activePoint.x / width) * 100))
    : 50;

  if (!hasData) {
    return (
      <div
        className="flex flex-col items-center justify-center rounded-xl bg-slate-900/60 border border-dashed border-slate-700 text-center px-4"
        style={{ height: `${heightPx}px` }}
      >
        <p className="text-xs font-semibold text-slate-300">
          No trend data in the selected date range
        </p>
        <p className="text-[11px] text-slate-500 mt-1">
          Adjust the From / To dates and click Apply.
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full select-none">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full overflow-visible"
        style={{ height: `${heightPx}px` }}
        onMouseLeave={() => setHoverIdx(null)}
      >
        <defs>
          <linearGradient id="hiveTrendAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#818CF8" stopOpacity="0.0" />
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
                stroke="#1E293B"
                strokeWidth="1"
                strokeDasharray={tick === 0 ? undefined : '3 4'}
              />
              <text
                x={padLeft - 8}
                y={y + 3}
                textAnchor="end"
                className="fill-slate-500 text-[10px] font-medium"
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
            transition={{ duration: 0.45 }}
          />
        )}

        {/* Smooth Line Stroke */}
        {linePath && (
          <motion.path
            d={linePath}
            fill="none"
            stroke="#00F0FF"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          />
        )}

        {/* Hover Vertical Guide */}
        {activePoint && (
          <line
            x1={activePoint.x}
            y1={padTop}
            x2={activePoint.x}
            y2={padTop + innerH}
            stroke="#00F0FF"
            strokeOpacity="0.4"
            strokeDasharray="3 3"
          />
        )}

        {/* Data Points & Hit Targets */}
        {points.map((pt, i) => {
          const isHovered = hoverIdx === i;
          return (
            <g key={pt.date || i}>
              {isHovered && (
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={10}
                  fill="#00F0FF"
                  fillOpacity="0.2"
                />
              )}
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isHovered ? 4.8 : pt.count > 0 ? 3.2 : 2}
                fill="#0F172A"
                stroke="#00F0FF"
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
              y={height - 4}
              textAnchor="middle"
              className="fill-slate-500 text-[10px] font-medium"
            >
              {pt.label}
            </text>
          ) : null
        )}
      </svg>

      {/* Floating Tooltip */}
      {activePoint && (
        <div
          className="pointer-events-none absolute -top-1 -translate-x-1/2 px-3 py-1 rounded-lg bg-[#080C14] border border-[#00F0FF]/40 text-white text-[11px] font-medium shadow-lg whitespace-nowrap z-20"
          style={{ left: `${tooltipLeftPct}%` }}
        >
          <span className="text-slate-400 mr-1.5">{activePoint.label}:</span>
          <span className="font-bold text-[#00F0FF]">{activePoint.count}</span>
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
  const size = 144;
  const strokeWidth = 12;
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
      <div className="relative w-[144px] h-[144px] flex items-center justify-center my-1">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="#1E293B"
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
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />
              ) : null
            )}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-2xl font-extrabold text-white leading-none font-display tabular-nums">
            {total}
          </span>
          <span className="text-[10.5px] text-slate-400 font-medium mt-1">
            {centerSubtitle}
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="w-full space-y-2 mt-3">
        {segments.map((seg) => (
          <div key={seg.label} className="space-y-1">
            <div className="flex items-center justify-between text-[12px]">
              <div className="flex items-center gap-2 text-slate-300 font-medium">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: seg.color }}
                />
                <span>{seg.label}</span>
              </div>
              <div className="font-semibold text-white tabular-nums">
                {seg.value}{' '}
                <span className="text-slate-400 font-medium">({seg.pct}%)</span>
              </div>
            </div>
            <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(100, Math.max(0, Number(seg.pct) || 0))}%`,
                  backgroundColor: seg.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
