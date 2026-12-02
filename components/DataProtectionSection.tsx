"use client";

import { useRef } from "react";
import { Settings2, Fingerprint, Headphones } from "lucide-react";
import { motion, useInView } from "framer-motion";

// ─── Location pins (Mercator, viewBox 0 0 1000 500) ──────────────────────────
const locations = [
  { label: "USA",       cx: 175, cy: 185 },
  { label: "KSA",       cx: 568, cy: 230 },
  { label: "UAE",       cx: 598, cy: 222 },
  { label: "India",     cx: 648, cy: 238 },
  { label: "Singapore", cx: 718, cy: 302 },
] as const;

// ─── Continent paths (Mercator, viewBox 0 0 1000 500) ────────────────────────
// Each shape is an approximation recognisable at small sizes.
const CONTINENTS = [
  // North America
  "M 72 82 L 158 52 L 205 57 L 258 72 L 278 108 L 285 158 L 265 208 L 235 252 L 192 272 L 158 262 L 128 232 L 98 192 L 75 150 Z",
  // Central America isthmus
  "M 192 272 L 215 268 L 230 285 L 218 305 L 198 300 Z",
  // South America
  "M 172 278 L 220 268 L 258 278 L 278 318 L 288 368 L 272 418 L 245 445 L 215 448 L 185 422 L 170 372 L 165 322 Z",
  // Greenland
  "M 295 25 L 345 18 L 368 36 L 362 68 L 332 78 L 296 65 L 280 44 Z",
  // Europe
  "M 438 68 L 495 55 L 535 68 L 548 100 L 542 134 L 522 158 L 490 164 L 460 152 L 442 128 L 436 98 Z",
  // Africa
  "M 448 168 L 515 152 L 562 168 L 586 215 L 592 275 L 578 345 L 552 398 L 518 418 L 484 414 L 455 372 L 442 302 L 436 232 Z",
  // Arabian Peninsula
  "M 542 188 L 594 182 L 618 208 L 620 248 L 602 272 L 572 278 L 548 260 L 538 232 Z",
  // Asia (mainland)
  "M 548 58 L 658 46 L 768 56 L 858 82 L 908 118 L 912 172 L 882 215 L 836 244 L 778 258 L 712 252 L 662 234 L 622 208 L 598 178 L 572 142 L 550 102 Z",
  // Indian subcontinent
  "M 622 198 L 668 192 L 695 212 L 718 248 L 712 282 L 688 302 L 658 298 L 635 275 L 626 238 Z",
  // Southeast Asia
  "M 718 248 L 758 238 L 788 258 L 795 288 L 775 318 L 745 325 L 722 308 Z",
  // Australia
  "M 742 328 L 825 312 L 878 328 L 908 368 L 912 414 L 886 448 L 836 462 L 784 452 L 748 426 L 731 388 Z",
  // Japan
  "M 872 118 L 898 112 L 908 132 L 896 152 L 874 152 L 862 135 Z",
  // UK / Ireland
  "M 448 82 L 468 76 L 476 92 L 465 108 L 448 104 Z",
  // Madagascar
  "M 572 338 L 582 328 L 592 345 L 585 372 L 572 375 L 564 358 Z",
] as const;

function WorldMap() {
  const continentPath = CONTINENTS.join(" ");
  return (
    <svg
      viewBox="0 0 1000 500"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="World map showing SpaceLean data server locations"
      className="w-full h-auto"
      role="img"
    >
      <defs>
        {/* Dot grid pattern */}
        <pattern id="dot-grid" x="0" y="0" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="1.8" cy="1.8" r="1.5" fill="#06b6d4" opacity="0.35" />
        </pattern>

        {/* Clip to continent shapes */}
        <clipPath id="continent-clip">
          <path d={continentPath} />
        </clipPath>
      </defs>

      {/* Solid continent fill — clearly visible on white */}
      <path
        d={continentPath}
        fill="rgba(6,182,212,0.07)"
        stroke="rgba(6,182,212,0.25)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Dot overlay clipped to land */}
      <rect
        x="0" y="0" width="1000" height="500"
        fill="url(#dot-grid)"
        clipPath="url(#continent-clip)"
      />

      {/* ── Location pins ── */}
      {locations.map(({ label, cx, cy }) => {
        // Choose label anchor: flip to right for labels near left edge
        const labelWidth = label.length <= 3 ? 70 : label === "Singapore" ? 100 : 80;
        const lx = cx - labelWidth / 2;

        return (
          <g key={label}>
            {/* Outer glow ring */}
            <circle cx={cx} cy={cy} r="9"  fill="rgba(6,182,212,0.12)" />
            <circle cx={cx} cy={cy} r="5.5" fill="rgba(6,182,212,0.25)" />
            {/* Core dot */}
            <circle cx={cx} cy={cy} r="3.2" fill="#06b6d4" />

            {/* Connector line upward */}
            <line
              x1={cx} y1={cy - 10}
              x2={cx} y2={cy - 32}
              stroke="#06b6d4"
              strokeWidth="1.5"
              opacity="0.7"
            />

            {/* Label pill */}
            <rect
              x={lx}
              y={cy - 60}
              width={labelWidth}
              height={26}
              rx="6"
              fill="white"
              stroke="rgba(6,182,212,0.5)"
              strokeWidth="1"
              filter="drop-shadow(0 1px 4px rgba(0,0,0,0.12))"
            />
            <text
              x={cx}
              y={cy - 47}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="15"
              fontWeight="700"
              fill="#171717"
              fontFamily="system-ui, -apple-system, sans-serif"
              letterSpacing="0.2"
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// ─── Right-side feature cards ─────────────────────────────────────────────────
const rightCards = [
  {
    id: "on-premise-setup",
    Icon: Settings2,
    heading: "On-premise Setup",
    description:
      "Take control of your data with enterprise on-premise setup, ensuring your data stays only on your network.",
  },
  {
    id: "pii-tokenization",
    Icon: Fingerprint,
    heading: "PII Tokenization",
    description:
      "Send messages and conduct surveys without sharing personal data, enabling secure sharing across your organization with token-based access.",
  },
  {
    id: "support-247",
    Icon: Headphones,
    heading: "24/7 Local Support",
    description:
      "Get 24/7 localised support for any platform-related queries.",
  },
] as const;

// ─── Main component ───────────────────────────────────────────────────────────
export default function DataProtectionSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      aria-labelledby="data-protection-heading"
      className="mt-20 mb-4"
    >
      {/* ── Section heading ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10"
      >
        <h2
          id="data-protection-heading"
          className="text-2xl sm:text-3xl font-bold tracking-tight leading-tight"
        >
          <span className="text-cyan-500">Safeguarding Your Data,</span>
          <br />
          <span className="text-neutral-800">Ensuring Confidentiality</span>
        </h2>
      </motion.div>

      {/* ── Two-column grid ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* LEFT — Local Data Servers card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          id="local-data-servers"
          className="rounded-2xl border border-black/[0.08] bg-white shadow-[0_2px_16px_rgba(0,0,0,0.04)] p-8 flex flex-col"
        >
          <h3 className="text-lg font-bold text-neutral-800 mb-2 text-center">
            Local Data Servers
          </h3>
          <p className="text-sm font-mono text-neutral-500 leading-relaxed text-center max-w-xs mx-auto mb-4">
            Customer data is locally hosted in Saudi Arabia, UAE, United States
            of America, Singapore &amp; India.
          </p>

          {/* Map container — light cyan background so dots always contrast */}
          <div className="flex-1 flex items-center justify-center rounded-xl bg-cyan-50/50 border border-cyan-100/60 p-4 min-h-[200px] mt-2">
            <WorldMap />
          </div>
        </motion.div>

        {/* RIGHT — Three stacked cards */}
        <div className="flex flex-col gap-5">
          {rightCards.map(({ id, Icon, heading, description }, idx) => (
            <motion.div
              key={id}
              id={id}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: 0.15 + idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex-1 rounded-2xl border border-black/[0.08] bg-white shadow-[0_2px_16px_rgba(0,0,0,0.04)] p-7 flex flex-col items-center text-center justify-center"
            >
              {/* Icon container */}
              <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-cyan-500" strokeWidth={1.5} />
              </div>
              <h3 className="text-base font-bold text-neutral-800 mb-2">{heading}</h3>
              <p className="text-sm font-mono text-neutral-500 leading-relaxed max-w-[260px]">
                {description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
