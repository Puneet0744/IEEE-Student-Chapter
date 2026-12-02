"use client";

import { motion, useReducedMotion } from "framer-motion";

export function ShannonWaveSculpture() {
  const shouldReduce = useReducedMotion();

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#171A17]/20 bg-[#171A17] shadow-2xl">
      {/* Warm Copper & Olive ambient gradient depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,rgba(196,119,74,0.24),transparent_58%),radial-gradient(circle_at_78%_70%,rgba(167,179,154,0.18),transparent_54%)]"
      />

      <svg
        viewBox="0 0 800 500"
        className="relative z-10 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="copperRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A7B39A" stopOpacity="0.2" />
            <stop offset="48%" stopColor="#C4774A" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#F3EFE5" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="sageRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F3EFE5" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#A7B39A" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#C4774A" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Architectural Grid Hairlines */}
        {[100, 200, 300, 400, 500, 600, 700].map((x) => (
          <line
            key={`vx-${x}`}
            x1={x}
            y1="0"
            x2={x}
            y2="500"
            stroke="#A7B39A"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
        ))}
        {[100, 200, 300, 400].map((y) => (
          <line
            key={`hz-${y}`}
            x1="0"
            y1={y}
            x2="800"
            y2={y}
            stroke="#A7B39A"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
        ))}

        {/* Concentric Signal Rings */}
        <motion.circle
          cx="400"
          cy="250"
          r="155"
          fill="none"
          stroke="#C4774A"
          strokeOpacity="0.35"
          strokeWidth="1.2"
          strokeDasharray="6 8"
          animate={shouldReduce ? undefined : { rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "400px 250px" }}
        />
        <motion.circle
          cx="400"
          cy="250"
          r="105"
          fill="rgba(52, 59, 50, 0.35)"
          stroke="#A7B39A"
          strokeOpacity="0.55"
          strokeWidth="1"
          animate={shouldReduce ? undefined : { scale: [1, 1.05, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "400px 250px" }}
        />

        {/* Harmonic Information Waveforms */}
        {[0, 1, 2, 3, 4].map((layer) => {
          const offset = (layer - 2) * 26;
          return (
            <motion.path
              key={layer}
              d={`M 40 ${250 + offset} C 200 ${110 + offset}, 310 ${390 + offset}, 440 ${240 + offset} S 640 ${130 + offset}, 760 ${250 + offset}`}
              fill="none"
              stroke={layer % 2 === 0 ? "url(#copperRibbon)" : "url(#sageRibbon)"}
              strokeWidth={layer === 2 ? 3 : 1.5}
              animate={
                shouldReduce
                  ? undefined
                  : {
                      d: [
                        `M 40 ${250 + offset} C 200 ${110 + offset}, 310 ${390 + offset}, 440 ${240 + offset} S 640 ${130 + offset}, 760 ${250 + offset}`,
                        `M 40 ${250 + offset} C 200 ${360 + offset}, 320 ${120 + offset}, 440 ${255 + offset} S 640 ${370 + offset}, 760 ${250 + offset}`,
                        `M 40 ${250 + offset} C 200 ${110 + offset}, 310 ${390 + offset}, 440 ${240 + offset} S 640 ${130 + offset}, 760 ${250 + offset}`,
                      ],
                    }
              }
              transition={{
                duration: 9 + layer * 1.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          );
        })}

        {/* Quantized Bit Nodes */}
        {[
          { cx: 165, cy: 195, r: 5, fill: "#F3EFE5" },
          { cx: 400, cy: 250, r: 7, fill: "#C4774A" },
          { cx: 560, cy: 192, r: 4.5, fill: "#A7B39A" },
          { cx: 655, cy: 292, r: 5, fill: "#F3EFE5" },
        ].map((node, i) => (
          <circle
            key={i}
            cx={node.cx}
            cy={node.cy}
            r={node.r}
            fill={node.fill}
          />
        ))}
      </svg>

      {/* Subtle Corner Telemetry */}
      <div className="absolute top-4 left-5 font-mono text-[10px] tracking-[0.2em] text-[#A7B39A] uppercase">
        1948 // SHANNON ENTROPY OPTICS
      </div>
      <div className="absolute right-5 bottom-4 rounded-full border border-[#C4774A]/45 bg-[#171A17]/85 px-3 py-1 font-mono text-[10px] text-[#C4774A]">
        H(X) = -Σ p(x) log₂ p(x)
      </div>
    </div>
  );
}

export function PolarFactorGraphVisual() {
  const shouldReduce = useReducedMotion();
  const rows = [70, 140, 210, 280];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#141714]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(196,119,74,0.25),transparent_60%)]"
      />
      <svg viewBox="0 0 640 350" className="h-full w-full" aria-hidden="true">
        {/* Butterfly channel connections */}
        {rows.map((y1, i) =>
          rows.map((y2, j) => (
            <line
              key={`edge-${i}-${j}`}
              x1="120"
              y1={y1}
              x2="320"
              y2={y2}
              stroke={i === j ? "#C4774A" : "#A7B39A"}
              strokeOpacity={i === j ? 0.65 : 0.16}
              strokeWidth={i === j ? 1.8 : 1}
            />
          ))
        )}
        {rows.map((y1, i) =>
          rows.map((y2, j) => (
            <line
              key={`edge2-${i}-${j}`}
              x1="320"
              y1={y1}
              x2="520"
              y2={y2}
              stroke={(i + j) % 2 === 0 ? "#F3EFE5" : "#A7B39A"}
              strokeOpacity={(i + j) % 2 === 0 ? 0.4 : 0.15}
              strokeWidth="1.2"
            />
          ))
        )}

        {/* Polar nodes */}
        {[120, 320, 520].map((x, colIdx) =>
          rows.map((y, rowIdx) => (
            <motion.circle
              key={`node-${colIdx}-${rowIdx}`}
              cx={x}
              cy={y}
              r={colIdx === 1 ? 8 : 6}
              fill={
                (colIdx + rowIdx) % 2 === 0 ? "#C4774A" : "#171A17"
              }
              stroke="#F3EFE5"
              strokeWidth="1.5"
              animate={
                shouldReduce
                  ? undefined
                  : { scale: [1, 1.18, 1] }
              }
              transition={{
                duration: 3 + rowIdx * 0.4,
                delay: colIdx * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: `${x}px ${y}px` }}
            />
          ))
        )}
      </svg>
    </div>
  );
}

export function CompressionPrismVisual() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#141714]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(167,179,154,0.2),transparent_62%)]"
      />
      <svg viewBox="0 0 480 270" className="h-full w-full" aria-hidden="true">
        {[18, 36, 54, 72, 90, 108].map((inset, idx) => (
          <rect
            key={inset}
            x={80 + inset}
            y={25 + inset * 0.6}
            width={320 - inset * 2}
            height={220 - inset * 1.2}
            rx={12}
            fill="none"
            stroke={idx % 2 === 0 ? "#C4774A" : "#A7B39A"}
            strokeOpacity={0.25 + idx * 0.11}
            strokeWidth={1.3}
          />
        ))}
        <polygon
          points="240,86 284,135 240,184 196,135"
          fill="rgba(196,119,74,0.22)"
          stroke="#F3EFE5"
          strokeWidth="1.5"
        />
        <circle cx="240" cy="135" r="7" fill="#C4774A" />
      </svg>
    </div>
  );
}

export function BottleneckContourVisual() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#141714]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(196,119,74,0.22),transparent_62%)]"
      />
      <svg viewBox="0 0 480 270" className="h-full w-full" aria-hidden="true">
        {[-60, -35, -15, 0, 15, 35, 60].map((spread, i) => (
          <path
            key={i}
            d={`M 30 ${135 + spread * 1.6} C 160 ${135 + spread * 1.4}, 205 ${135 + spread * 0.18}, 240 ${135 + spread * 0.14} S 320 ${135 + spread * 1.3}, 450 ${135 + spread * 1.5}`}
            fill="none"
            stroke={i === 3 ? "#C4774A" : "#A7B39A"}
            strokeOpacity={i === 3 ? 0.95 : 0.35}
            strokeWidth={i === 3 ? 2.4 : 1.2}
          />
        ))}
        <circle
          cx="240"
          cy="135"
          r="26"
          fill="rgba(23,26,23,0.8)"
          stroke="#C4774A"
          strokeWidth="2"
        />
        <circle cx="240" cy="135" r="6" fill="#F3EFE5" />
      </svg>
    </div>
  );
}
