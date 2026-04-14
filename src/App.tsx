import { useState, useEffect, useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";

/* ------------------------------------------------------------------ */
/*  FadeIn wrapper                                                     */
/* ------------------------------------------------------------------ */
function FadeIn({
  children,
  direction = "up",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  direction?: "up" | "left" | "right";
  delay?: number;
  className?: string;
}) {
  const initial = {
    opacity: 0,
    y: direction === "up" ? 40 : 0,
    x: direction === "left" ? -40 : direction === "right" ? 40 : 0,
  };
  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Section header                                                     */
/* ------------------------------------------------------------------ */
function SectionHeader({
  exhibit,
  title,
  color,
}: {
  exhibit: string;
  title: string;
  color: string;
}) {
  return (
    <FadeIn className="mb-12">
      <p
        className="text-sm tracking-[0.3em] uppercase mb-2"
        style={{ fontFamily: "'JetBrains Mono', monospace", color: "var(--alarm-red)" }}
      >
        {exhibit}
      </p>
      <h2
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          color,
          fontSize: "clamp(2rem, 5vw, 4rem)",
          lineHeight: 1,
          letterSpacing: "0.04em",
          margin: 0,
        }}
      >
        {title}
      </h2>
    </FadeIn>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 0: HERO                                                    */
/* ------------------------------------------------------------------ */
function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center px-6"
      style={{
        background: `
          repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(255,255,255,0.015) 2px,
            rgba(255,255,255,0.015) 4px
          ),
          var(--void)
        `,
      }}
    >
      <FadeIn>
        <h1
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(3rem, 8vw, 7rem)",
            color: "var(--alarm-red)",
            lineHeight: 1,
            letterSpacing: "0.05em",
            margin: 0,
          }}
        >
          THE CHEMICAL LEASH
        </h1>
      </FadeIn>

      <FadeIn delay={0.2}>
        <p
          className="max-w-2xl mx-auto mt-6"
          style={{
            fontFamily: "'Lora', Georgia, serif",
            fontStyle: "italic",
            color: "var(--evidence-white)",
            opacity: 0.6,
            fontSize: "clamp(1rem, 2vw, 1.35rem)",
            lineHeight: 1.6,
          }}
        >
          How Harvard, Big Pharma, and a Corrupted Diagnosis Stole a Generation
          of Brilliant Minds
        </p>
      </FadeIn>

      <FadeIn delay={0.4}>
        <p
          className="mt-6"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.7rem",
            color: "var(--steel)",
            letterSpacing: "0.15em",
          }}
        >
          By Bret Kerr &nbsp;|&nbsp; ACRA Insight &nbsp;|&nbsp; 2026
        </p>
      </FadeIn>

      <motion.p
        className="absolute bottom-12"
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.7rem",
          color: "var(--alarm-red)",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
        }}
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        Scroll to open the file
      </motion.p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 1: THE 4000% SURGE                                        */
/* ------------------------------------------------------------------ */

const US_DATA = [
  { year: 1994, value: 25 },
  { year: 1996, value: 50 },
  { year: 1998, value: 150 },
  { year: 2000, value: 400 },
  { year: 2002, value: 850 },
  { year: 2003, value: 1003 },
];

const UK_DATA = [
  { year: 1994, value: 20 },
  { year: 1996, value: 25 },
  { year: 1998, value: 30 },
  { year: 2000, value: 40 },
  { year: 2002, value: 60 },
  { year: 2003, value: 80 },
];

function buildPath(
  data: { year: number; value: number }[],
  chartW: number,
  chartH: number,
  padL: number,
  padT: number,
) {
  const maxY = 1100;
  const minX = 1994;
  const maxX = 2003;

  return data
    .map((d, i) => {
      const x = padL + ((d.year - minX) / (maxX - minX)) * chartW;
      const y = padT + chartH - (d.value / maxY) * chartH;
      return `${i === 0 ? "M" : "L"}${x},${y}`;
    })
    .join(" ");
}

function buildAreaPath(
  data: { year: number; value: number }[],
  chartW: number,
  chartH: number,
  padL: number,
  padT: number,
) {
  const maxY = 1100;
  const minX = 1994;
  const maxX = 2003;

  const lineParts = data.map((d, i) => {
    const x = padL + ((d.year - minX) / (maxX - minX)) * chartW;
    const y = padT + chartH - (d.value / maxY) * chartH;
    return `${i === 0 ? "M" : "L"}${x},${y}`;
  });

  const lastX = padL + ((data[data.length - 1].year - minX) / (maxX - minX)) * chartW;
  const firstX = padL + ((data[0].year - minX) / (maxX - minX)) * chartW;
  const baseline = padT + chartH;

  return `${lineParts.join(" ")} L${lastX},${baseline} L${firstX},${baseline} Z`;
}

function SurgeChart() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  const svgW = 700;
  const svgH = 400;
  const padL = 60;
  const padT = 20;
  const padR = 20;
  const padB = 40;
  const chartW = svgW - padL - padR;
  const chartH = svgH - padT - padB;

  const usPath = buildPath(US_DATA, chartW, chartH, padL, padT);
  const ukPath = buildPath(UK_DATA, chartW, chartH, padL, padT);
  const areaPath = buildAreaPath(US_DATA, chartW, chartH, padL, padT);

  const yTicks = [0, 200, 400, 600, 800, 1000];
  const xTicks = [1994, 1996, 1998, 2000, 2002, 2003];

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${svgW} ${svgH}`}
      className="w-full max-w-3xl mx-auto"
      style={{ fontFamily: "'JetBrains Mono', monospace" }}
    >
      <rect width={svgW} height={svgH} fill="var(--redact-black)" rx={4} />

      {/* grid lines */}
      {yTicks.map((t) => {
        const y = padT + chartH - (t / 1100) * chartH;
        return (
          <g key={t}>
            <line x1={padL} x2={svgW - padR} y1={y} y2={y} stroke="#333" strokeWidth={0.5} />
            <text x={padL - 8} y={y + 4} fill="#666" fontSize={10} textAnchor="end">
              {t}
            </text>
          </g>
        );
      })}

      {/* x labels */}
      {xTicks.map((yr) => {
        const x = padL + ((yr - 1994) / (2003 - 1994)) * chartW;
        return (
          <text key={yr} x={x} y={svgH - 8} fill="#666" fontSize={10} textAnchor="middle">
            {yr}
          </text>
        );
      })}

      {/* area fill */}
      <motion.path
        d={areaPath}
        fill="var(--alarm-red)"
        fillOpacity={0.1}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.8 }}
      />

      {/* UK line */}
      <motion.path
        d={ukPath}
        fill="none"
        stroke="#555"
        strokeWidth={1.5}
        strokeDasharray="6 4"
        initial={{ pathLength: 0 }}
        animate={inView ? { pathLength: 1 } : {}}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />

      {/* US line */}
      <motion.path
        d={usPath}
        fill="none"
        stroke="var(--alarm-red)"
        strokeWidth={3}
        initial={{ pathLength: 0 }}
        animate={inView ? { pathLength: 1 } : {}}
        transition={{ duration: 2, ease: "easeOut" }}
      />

      {/* Legend */}
      <rect x={padL + 10} y={padT + 10} width={12} height={3} fill="var(--alarm-red)" />
      <text x={padL + 28} y={padT + 14} fill="var(--evidence-white)" fontSize={9}>
        US Diagnostic Rate
      </text>
      <line
        x1={padL + 10}
        y1={padT + 26}
        x2={padL + 22}
        y2={padT + 26}
        stroke="#555"
        strokeWidth={1.5}
        strokeDasharray="4 3"
      />
      <text x={padL + 28} y={padT + 29} fill="#888" fontSize={9}>
        UK Diagnostic Rate
      </text>

      {/* Y-axis label */}
      <text
        x={12}
        y={svgH / 2}
        fill="#555"
        fontSize={8}
        textAnchor="middle"
        transform={`rotate(-90, 12, ${svgH / 2})`}
      >
        per 100,000 youth
      </text>
    </svg>
  );
}

function SurgeSection() {
  return (
    <section className="px-6 py-24 max-w-5xl mx-auto">
      <SectionHeader exhibit="EXHIBIT A" title="THE 4,000% SURGE" color="var(--file-amber)" />

      <div className="flex flex-col lg:flex-row items-center gap-8">
        <div className="flex-1 w-full">
          <SurgeChart />
        </div>
        <FadeIn direction="right" className="lg:w-48 text-center lg:text-left">
          <p
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(3rem, 6vw, 5rem)",
              color: "var(--alarm-red)",
              lineHeight: 1,
            }}
          >
            4,000%
          </p>
          <p
            className="mt-2 text-sm"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              color: "#888",
            }}
          >
            increase in US pediatric bipolar diagnoses
          </p>
        </FadeIn>
      </div>

      <FadeIn className="mt-16 max-w-3xl mx-auto text-left">
        <p className="leading-relaxed" style={{ color: "var(--evidence-white)", opacity: 0.75 }}>
          Between 1994 and 2003, pediatric bipolar disorder diagnoses in the United States exploded
          by over 4,000%. This was not driven by an epidemic of mental illness in American children.
          It was driven by a single research group at Massachusetts General Hospital, led by Dr.
          Joseph Biederman, who systematically redefined childhood behavior to fit adult psychiatric
          categories &mdash; and received $1.6 million in undisclosed pharmaceutical industry
          payments while doing so.
        </p>
      </FadeIn>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 2: SEPARATED AT BIRTH?                                     */
/* ------------------------------------------------------------------ */

interface TraitPair {
  healthy: string;
  healthyDesc: string;
  pathologized: string;
  pathologizedDesc: string;
}

const TRAIT_PAIRS: TraitPair[] = [
  {
    healthy: "Psychomotor Overexcitability",
    healthyDesc: "Rapid speech, surplus energy, constant movement",
    pathologized: "Mania / Psychomotor Agitation",
    pathologizedDesc: "Classified as pathological hyperactivity requiring chemical intervention",
  },
  {
    healthy: "Emotional Overexcitability",
    healthyDesc: "Intense feelings, deep empathy, extremes of joy",
    pathologized: "Affective Storms / Bipolar Mood Lability",
    pathologizedDesc: "Reframed as dangerous emotional dysregulation",
  },
  {
    healthy: "Intellectual Overexcitability",
    healthyDesc: "Questioning authority, intense persistence",
    pathologized: "Oppositional Defiance / Rage Attacks",
    pathologizedDesc: "Treated as behavioral disorder requiring suppression",
  },
  {
    healthy: "Imaginational Overexcitability",
    healthyDesc: "Creative vision, believing they can solve huge problems",
    pathologized: "Grandiosity / Delusion",
    pathologizedDesc: "Interpreted as psychotic symptom of mania",
  },
  {
    healthy: "Hyperfocus / Flow State",
    healthyDesc: "Sleeplessness due to intense intellectual engagement",
    pathologized: "Decreased Need for Sleep (Mania)",
    pathologizedDesc: "Used as cardinal diagnostic criterion for bipolar disorder",
  },
];

function TraitCard({ pair }: { pair: TraitPair }) {
  const [showPathologized, setShowPathologized] = useState(false);

  return (
    <div
      className="cursor-pointer"
      onClick={() => setShowPathologized(!showPathologized)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") setShowPathologized(!showPathologized);
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Healthy side */}
        <motion.div
          className="p-5 border-l-4"
          style={{ borderRadius: "4px 0 0 4px" }}
          animate={{
            borderColor: showPathologized ? "#333" : "var(--clinical-green)",
            backgroundColor: showPathologized ? "rgba(26,26,30,0.5)" : "rgba(0,255,136,0.05)",
          }}
          transition={{ duration: 0.3 }}
        >
          <p
            className="text-xs tracking-widest uppercase mb-1"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              color: "var(--clinical-green)",
              opacity: showPathologized ? 0.3 : 1,
            }}
          >
            Dabrowski Framework
          </p>
          <p
            className="font-bold"
            style={{
              color: "var(--evidence-white)",
              opacity: showPathologized ? 0.4 : 1,
            }}
          >
            {pair.healthy}
          </p>
          <p
            className="text-sm mt-1"
            style={{ color: "#999", opacity: showPathologized ? 0.3 : 1 }}
          >
            {pair.healthyDesc}
          </p>
        </motion.div>

        {/* Pathologized side */}
        <motion.div
          className="p-5 border-r-4"
          style={{ borderRadius: "0 4px 4px 0" }}
          animate={{
            borderColor: showPathologized ? "var(--alarm-red)" : "#333",
            backgroundColor: showPathologized
              ? "rgba(230,57,70,0.08)"
              : "rgba(26,26,30,0.5)",
          }}
          transition={{ duration: 0.3 }}
        >
          <p
            className="text-xs tracking-widest uppercase mb-1"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              color: "var(--alarm-red)",
              opacity: showPathologized ? 1 : 0.3,
            }}
          >
            Biederman Paradigm
          </p>
          <p
            className="font-bold"
            style={{
              color: "var(--evidence-white)",
              opacity: showPathologized ? 1 : 0.4,
            }}
          >
            {pair.pathologized}
          </p>
          <p
            className="text-sm mt-1"
            style={{ color: "#999", opacity: showPathologized ? 1 : 0.3 }}
          >
            {pair.pathologizedDesc}
          </p>
        </motion.div>
      </div>
    </div>
  );
}

function PathologizationSection() {
  return (
    <section className="px-6 py-24 max-w-5xl mx-auto">
      <SectionHeader
        exhibit="EXHIBIT B"
        title="SEPARATED AT BIRTH?"
        color="var(--clinical-green)"
      />

      <FadeIn>
        <p
          className="text-center text-sm mb-8"
          style={{ fontFamily: "'JetBrains Mono', monospace", color: "#666" }}
        >
          Click each row to toggle between framework interpretations
        </p>
      </FadeIn>

      <div className="space-y-4">
        {TRAIT_PAIRS.map((pair, i) => (
          <FadeIn key={i} delay={i * 0.1}>
            <TraitCard pair={pair} />
          </FadeIn>
        ))}
      </div>

      {/* Pull quote */}
      <FadeIn className="mt-16 max-w-3xl mx-auto">
        <blockquote
          className="pl-6 py-4"
          style={{
            borderLeft: "3px solid var(--alarm-red)",
            fontFamily: "'Lora', Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(1.05rem, 2vw, 1.3rem)",
            lineHeight: 1.7,
            color: "var(--evidence-white)",
            opacity: 0.85,
          }}
        >
          Under this framework, a fourteen-year-old who stayed awake for three consecutive days
          writing complex code was not experiencing a productive flow state. He was experiencing a
          manic episode requiring immediate chemical stabilization.
        </blockquote>
      </FadeIn>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 3: THE CHEMICAL LEASH (HDAC)                               */
/* ------------------------------------------------------------------ */

function NeuronGraphic({ blocked }: { blocked: boolean }) {
  const color = blocked ? "var(--alarm-red)" : "var(--clinical-green)";
  return (
    <svg viewBox="0 0 200 140" className="w-full max-w-xs mx-auto my-4">
      {/* Cell body */}
      <circle
        cx={100}
        cy={70}
        r={20}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        opacity={0.7}
      />

      {/* Dendrites */}
      {[30, 60, 120, 150].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x2 = 100 + Math.cos(rad) * 50;
        const y2 = 70 + Math.sin(rad) * 40;
        return (
          <g key={i}>
            <line
              x1={100}
              y1={70}
              x2={x2}
              y2={y2}
              stroke={color}
              strokeWidth={1}
              opacity={0.5}
            />
            <circle cx={x2} cy={y2} r={4} fill={color} opacity={blocked ? 0.2 : 0.6} />
          </g>
        );
      })}

      {/* Axon */}
      <line x1={100} y1={90} x2={100} y2={130} stroke={color} strokeWidth={1.5} opacity={0.6} />

      {/* Pruning indicators */}
      {!blocked && (
        <>
          <line
            x1={60}
            y1={40}
            x2={50}
            y2={35}
            stroke={color}
            strokeWidth={0.8}
            opacity={0.3}
            strokeDasharray="3 2"
          />
          <line
            x1={140}
            y1={45}
            x2={155}
            y2={38}
            stroke={color}
            strokeWidth={0.8}
            opacity={0.3}
            strokeDasharray="3 2"
          />
          <text x={155} y={35} fill={color} fontSize={7} opacity={0.5}>
            pruned
          </text>
        </>
      )}

      {/* HDAC block label */}
      {blocked && (
        <>
          <rect
            x={30}
            y={55}
            width={140}
            height={18}
            rx={2}
            fill="var(--alarm-red)"
            fillOpacity={0.15}
            stroke="var(--alarm-red)"
            strokeWidth={0.8}
          />
          <text
            x={100}
            y={67}
            fill="var(--alarm-red)"
            fontSize={8}
            textAnchor="middle"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            HDAC INHIBITOR ACTIVE
          </text>
        </>
      )}
    </svg>
  );
}

function CountUpStat({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState("0");
  const numericValue = parseInt(value.replace(/,/g, ""), 10);

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const current = Math.round(numericValue * progress);
      setDisplay(current.toLocaleString());
      if (step >= steps) {
        setDisplay(numericValue.toLocaleString());
        clearInterval(timer);
      }
    }, interval);
    return () => clearInterval(timer);
  }, [inView, numericValue]);

  return (
    <div ref={ref} className="text-center">
      <p
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          color: "var(--alarm-red)",
          lineHeight: 1,
        }}
      >
        {display}
      </p>
      <p
        className="mt-2 text-xs"
        style={{ fontFamily: "'JetBrains Mono', monospace", color: "#888" }}
      >
        {label}
      </p>
    </div>
  );
}

function ChemicalLeashSection() {
  return (
    <section className="px-6 py-24 max-w-5xl mx-auto">
      <SectionHeader exhibit="EXHIBIT C" title="THE CHEMICAL LEASH" color="var(--alarm-red)" />

      {/* Two panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FadeIn direction="left">
          <div
            className="p-6 rounded"
            style={{
              background: "var(--redact-black)",
              borderLeft: "3px solid var(--clinical-green)",
            }}
          >
            <h3
              className="text-lg mb-4"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                color: "var(--clinical-green)",
                letterSpacing: "0.05em",
              }}
            >
              Healthy Pruning
            </h3>
            <NeuronGraphic blocked={false} />
            <p className="text-sm leading-relaxed mt-4" style={{ color: "#bbb" }}>
              During adolescence, the brain eliminates redundant synaptic connections. This pruning
              optimizes neural networks and solidifies executive function.
            </p>
            <p
              className="mt-4 text-xs"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color: "var(--clinical-green)",
              }}
            >
              SYNAPTIC PRUNING &rarr; OPTIMIZED NETWORKS
            </p>
          </div>
        </FadeIn>

        <FadeIn direction="right">
          <div
            className="p-6 rounded"
            style={{
              background: "rgba(10,10,12,0.8)",
              borderRight: "3px solid var(--alarm-red)",
            }}
          >
            <h3
              className="text-lg mb-4"
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                color: "var(--alarm-red)",
                letterSpacing: "0.05em",
              }}
            >
              Valproate Intervention
            </h3>
            <NeuronGraphic blocked={true} />
            <p className="text-sm leading-relaxed mt-4" style={{ color: "#bbb" }}>
              Valproate forces chromatin into an open state, pathologically suppressing the pruning
              process. Neural networks remain diffuse and inefficient. Processing speed drops.
              Working memory degrades.
            </p>
            <p
              className="mt-4 text-xs"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                color: "var(--alarm-red)",
              }}
            >
              HDAC INHIBITION &rarr; DEVELOPMENTAL ARREST
            </p>
          </div>
        </FadeIn>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16">
        <FadeIn delay={0}>
          <CountUpStat value="800,000" label="children received PBD diagnosis (1995-2010)" />
        </FadeIn>
        <FadeIn delay={0.2}>
          <CountUpStat value="30,000" label="estimated highly misdiagnosed 2e children" />
        </FadeIn>
        <FadeIn delay={0.4}>
          <CountUpStat value="20,000" label="subjected to long-term valproate" />
        </FadeIn>
      </div>

      {/* VIRCD callout */}
      <FadeIn className="mt-16">
        <div
          className="p-8 rounded"
          style={{
            background: "var(--redact-black)",
            border: "1px solid var(--alarm-red)",
            borderTop: "3px solid var(--alarm-red)",
          }}
        >
          <p
            className="text-xs tracking-widest uppercase mb-4"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              color: "var(--alarm-red)",
            }}
          >
            Valproate-Induced Reversible Cognitive Decline (VIRCD)
          </p>
          <p
            className="leading-relaxed"
            style={{
              fontFamily: "'Special Elite', cursive",
              fontSize: "clamp(0.95rem, 1.8vw, 1.15rem)",
              color: "var(--evidence-white)",
              opacity: 0.9,
              lineHeight: 1.8,
            }}
          >
            In exceptional minds, this biochemical interruption effectively halts cognitive
            maturation, trapping the high-IQ adolescent in a state of neuro-developmental stasis
            &mdash; a pharmacological containment of brilliance.
          </p>
        </div>
      </FadeIn>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 4: RESTORATIVE JUSTICE DEFICIT                             */
/* ------------------------------------------------------------------ */

function AnimatedSettlement() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [abbottDisplay, setAbbottDisplay] = useState("$0");
  const [omnicareDisplay, setOmnicareDisplay] = useState("$0");

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 80;
    const interval = duration / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const abbott = Math.round(1500000000 * progress);
      const omnicare = Math.round(124000000 * progress);
      setAbbottDisplay(`$${abbott.toLocaleString()}`);
      setOmnicareDisplay(`$${omnicare.toLocaleString()}`);
      if (step >= steps) {
        setAbbottDisplay("$1,500,000,000");
        setOmnicareDisplay("$124,000,000");
        clearInterval(timer);
      }
    }, interval);
    return () => clearInterval(timer);
  }, [inView]);

  return (
    <div ref={ref}>
      <div
        className="overflow-x-auto rounded"
        style={{ background: "var(--redact-black)", border: "1px solid #333" }}
      >
        <table
          className="w-full text-left"
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
        >
          <thead>
            <tr style={{ borderBottom: "1px solid #333" }}>
              <th
                className="p-4 text-xs tracking-widest uppercase"
                style={{ color: "#666" }}
              >
                Entity
              </th>
              <th
                className="p-4 text-xs tracking-widest uppercase"
                style={{ color: "#666" }}
              >
                Settlement
              </th>
              <th
                className="p-4 text-xs tracking-widest uppercase"
                style={{ color: "#666" }}
              >
                Victim Allocation
              </th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: "1px solid #222" }}>
              <td className="p-4 text-sm" style={{ color: "var(--evidence-white)" }}>
                Abbott Labs (Depakote Off-Label)
              </td>
              <td className="p-4 text-sm" style={{ color: "var(--file-amber)" }}>
                {abbottDisplay}
              </td>
              <td className="p-4 text-sm">
                <motion.span
                  style={{ color: "var(--alarm-red)" }}
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  $0.00
                </motion.span>
              </td>
            </tr>
            <tr style={{ borderBottom: "1px solid #222" }}>
              <td className="p-4 text-sm" style={{ color: "var(--evidence-white)" }}>
                Omnicare (Kickbacks)
              </td>
              <td className="p-4 text-sm" style={{ color: "var(--file-amber)" }}>
                {omnicareDisplay}
              </td>
              <td className="p-4 text-sm">
                <motion.span
                  style={{ color: "var(--alarm-red)" }}
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.3,
                  }}
                >
                  $0.00
                </motion.span>
              </td>
            </tr>
            <tr>
              <td
                className="p-4 text-sm font-bold"
                style={{ color: "var(--evidence-white)" }}
              >
                TOTAL TO GOVERNMENTS
              </td>
              <td
                className="p-4 text-sm font-bold"
                style={{ color: "var(--file-amber)" }}
              >
                ~$1.62 BILLION
              </td>
              <td
                className="p-4 text-sm font-bold"
                style={{ color: "var(--alarm-red)" }}
              >
                THE LOST GENERATION
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

function JusticeSection() {
  return (
    <section className="px-6 py-24 max-w-5xl mx-auto">
      <SectionHeader
        exhibit="EXHIBIT D"
        title="THE RESTORATIVE JUSTICE DEFICIT"
        color="var(--file-amber)"
      />

      <FadeIn>
        <AnimatedSettlement />
      </FadeIn>

      <FadeIn className="mt-16 text-center">
        <p
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(3rem, 6vw, 5rem)",
            color: "var(--alarm-red)",
            lineHeight: 1,
          }}
        >
          THE LOST GENERATION
        </p>
        <p
          className="max-w-2xl mx-auto mt-6"
          style={{
            color: "#888",
            fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)",
            lineHeight: 1.7,
          }}
        >
          Billions recovered. Zero allocated to the children whose minds were chemically suppressed
          during the most critical window of their neurological development.
        </p>
      </FadeIn>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SECTION 5: FOOTER                                                  */
/* ------------------------------------------------------------------ */
function Footer() {
  return (
    <footer
      className="px-6 py-16 text-center"
      style={{ borderTop: "1px solid #222", background: "var(--void)" }}
    >
      <p
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "1.5rem",
          color: "var(--evidence-white)",
          letterSpacing: "0.1em",
          opacity: 0.5,
        }}
      >
        The Chemical Leash
      </p>
      <p
        className="mt-2 text-xs"
        style={{ fontFamily: "'JetBrains Mono', monospace", color: "#555" }}
      >
        ACRA Insight LLC
      </p>

      <p
        className="mt-8 max-w-xl mx-auto text-xs leading-relaxed"
        style={{ color: "#555" }}
      >
        This investigation synthesizes published peer-reviewed research, DOJ settlement records, and
        Senate Finance Committee findings.
      </p>

      <div
        className="mt-6 flex flex-wrap justify-center gap-6 text-xs"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        <a
          href="https://contextjamming.substack.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
          style={{ color: "var(--file-amber)" }}
        >
          Context Jamming
        </a>
        <a
          href="https://gemclaw.click"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
          style={{ color: "var(--file-amber)" }}
        >
          gemclaw.click
        </a>
        <a
          href="https://github.com/bretkerr"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
          style={{ color: "var(--file-amber)" }}
        >
          github.com/bretkerr
        </a>
      </div>

      <p className="mt-8 text-xs" style={{ color: "#333" }}>
        Built with Claude Code
      </p>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  APP                                                                */
/* ------------------------------------------------------------------ */
export default function App() {
  return (
    <main>
      <Hero />
      <SurgeSection />
      <PathologizationSection />
      <ChemicalLeashSection />
      <JusticeSection />
      <Footer />
    </main>
  );
}
