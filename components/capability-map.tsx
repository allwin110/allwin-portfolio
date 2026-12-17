"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { capabilities, type CapabilityViz } from "@/app/data/content";

/* The capabilities strip: quiet chips that each open a small pane of glass with a
   drawn infographic. Hover or focus opens it on a desk; a tap toggles it on a phone. */

const i = (n: number) => ({ "--i": n }) as CSSProperties;

function Viz({ kind }: { kind: CapabilityViz }) {
  const art: Record<CapabilityViz, ReactNode> = {
    // Tangled requirements fade back as three clean lines draw through them
    untangle: (
      <>
        <path className="v-tangle" d="M16 26 C56 6 70 58 110 30 S170 8 224 40" />
        <path className="v-tangle" d="M16 52 C48 84 86 18 120 60 S190 86 224 50" />
        <path className="v-tangle" d="M16 80 C60 60 80 100 130 74 S196 40 224 78" />
        {[30, 52, 74].map((y, n) => (
          <g key={y} style={i(n)}>
            <path className="v-draw v-acc" pathLength={1} d={`M16 ${y} H216`} />
            <circle className="v-pop v-acc-fill" cx={222} cy={y} r={4} />
          </g>
        ))}
      </>
    ),
    // A cluster wakes node by node; the one that broke is found and turns healthy
    cluster: (
      <>
        {Array.from({ length: 18 }, (_, n) => {
          const col = n % 6, row = Math.floor(n / 6);
          const flagged = n === 9;
          return (
            <rect key={n} className={flagged ? "v-node v-flag" : "v-node"} style={i(col + row)} x={22 + col * 34} y={14 + row * 28} width={26} height={18} rx={5} />
          );
        })}
        <circle className="v-ring" cx={22 + 3 * 34 + 13} cy={14 + 28 + 9} r={16} />
      </>
    ),
    // PRD to build along one line, with AI in the middle doing the sorting
    pipeline: (
      <>
        <path className="v-draw v-line" pathLength={1} d="M30 52 H210" />
        {["PRD", "AI", "Flow", "Build"].map((label, n) => (
          <g key={label} className="v-pop" style={i(n)}>
            <rect className={label === "AI" ? "v-pill v-pill-acc" : "v-pill"} x={30 + n * 60 - 24} y={41} width={48} height={22} rx={11} />
            <text className={label === "AI" ? "v-label v-label-acc" : "v-label"} x={30 + n * 60} y={56} textAnchor="middle">{label}</text>
          </g>
        ))}
        <circle className="v-runner" cx={30} cy={52} r={3.5} />
        <path className="v-draw v-apr" pathLength={1} d="M150 30 q30 -16 60 0" style={i(3)} />
        <text className="v-tiny" x={180} y={18} textAnchor="middle">validated</text>
      </>
    ),
    // A flat structure grows from one root, two levels deep
    tree: (
      <>
        {["M120 22 V36 H50 V46", "M120 22 V46", "M120 22 V36 H190 V46", "M120 58 V72 H95 V82", "M120 58 V72 H145 V82", "M190 58 V82"].map((d, n) => (
          <path key={d} className="v-draw v-line" pathLength={1} d={d} style={i(n < 3 ? 0 : 2)} />
        ))}
        {[[120, 16, 0], [50, 52, 1], [120, 52, 1], [190, 52, 1], [95, 88, 3], [145, 88, 3], [190, 88, 3]].map(([x, y, d], n) => (
          <rect key={n} className={n === 0 ? "v-pop v-acc-fill" : "v-pop v-leaf"} style={i(d)} x={x - 14} y={y - 6} width={28} height={12} rx={6} />
        ))}
      </>
    ),
    // Tokens on the left become a component on the right
    tokens: (
      <>
        {Array.from({ length: 6 }, (_, n) => (
          <rect key={n} className={`v-pop v-swatch v-sw${n}`} style={i(n)} x={18 + (n % 3) * 22} y={26 + Math.floor(n / 3) * 22} width={16} height={16} rx={4} />
        ))}
        <path className="v-draw v-line" pathLength={1} d="M92 48 H108" style={i(3)} />
        <path className="v-pop v-line" d="M104 44 L109 48 L104 52" style={i(3)} />
        <rect className="v-pop v-card" style={i(4)} x={118} y={14} width={106} height={76} rx={9} />
        <rect className="v-grow v-bar-acc" style={i(5)} x={128} y={24} width={52} height={8} rx={4} />
        <rect className="v-grow v-bar" style={i(6)} x={128} y={42} width={84} height={6} rx={3} />
        <rect className="v-grow v-bar" style={i(7)} x={128} y={54} width={64} height={6} rx={3} />
        <rect className="v-pop v-pill-acc" style={i(8)} x={128} y={68} width={40} height={14} rx={7} />
      </>
    ),
    // Text on its ground, a contrast meter passing 4.5:1, and a focus ring that draws itself
    contrast: (
      <>
        <rect className="v-card" x={16} y={18} width={62} height={52} rx={9} />
        <text className="v-aa" x={47} y={53} textAnchor="middle">Aa</text>
        <text className="v-tiny" x={100} y={26}>contrast</text>
        <rect className="v-track" x={100} y={32} width={124} height={8} rx={4} />
        <rect className="v-grow v-acc-fill" x={100} y={32} width={124} height={8} rx={4} />
        <path className="v-apr" d="M180 28 V44" />
        <text className="v-tiny v-apr-text" x={180} y={56} textAnchor="middle">4.5 : 1</text>
        <rect className="v-pill" x={104} y={70} width={60} height={20} rx={10} />
        <rect className="v-draw v-focus" pathLength={1} x={100} y={66} width={68} height={28} rx={14} style={i(4)} />
        <text className="v-label" x={134} y={84} textAnchor="middle">Deploy</text>
      </>
    ),
    // Access that reads like a sentence: who can do what, filled in one diagonal at a time
    matrix: (
      <>
        {["Read", "Edit", "Deploy", "Billing"].map((h, c) => (
          <text key={h} className="v-tiny" x={112 + c * 34} y={14} textAnchor="middle">{h}</text>
        ))}
        {[["Admin", 4], ["Operator", 3], ["Viewer", 1]].map(([role, allowed], r) => (
          <g key={role}>
            <text className="v-label v-label-left" x={16} y={36 + r * 26}>{role}</text>
            {[0, 1, 2, 3].map((c) => {
              const on = c < (allowed as number);
              return (
                <g key={c} className="v-pop" style={i(r + c)}>
                  <circle className={on ? "v-acc-fill" : "v-empty"} cx={112 + c * 34} cy={32 + r * 26} r={8} />
                  {on && <path className="v-check" d={`M${108 + c * 34} ${32 + r * 26} l3 3 l5 -6`} />}
                </g>
              );
            })}
          </g>
        ))}
      </>
    ),
    // Code on the left builds the layout on the right
    code: (
      <>
        <text className="v-label v-glyph" x={16} y={20}>{"</>"}</text>
        {[[16, 60], [26, 74], [36, 52], [36, 66], [26, 40], [16, 30]].map(([x, w], n) => (
          <rect key={n} className={n === 2 || n === 3 ? "v-grow v-bar-acc" : "v-grow v-bar"} style={i(n)} x={x} y={30 + n * 11} width={w} height={5} rx={2.5} />
        ))}
        <rect className="v-caret" x={50} y={85} width={2} height={9} />
        <rect className="v-card" x={130} y={12} width={94} height={80} rx={9} />
        <rect className="v-grow v-bar" style={i(1)} x={138} y={20} width={78} height={10} rx={3} />
        <rect className="v-grow v-leaf" style={i(2)} x={138} y={36} width={36} height={48} rx={4} />
        <rect className="v-grow v-bar-acc" style={i(3)} x={180} y={36} width={36} height={20} rx={4} />
        <rect className="v-grow v-bar" style={i(4)} x={180} y={62} width={36} height={22} rx={4} />
      </>
    ),
  };
  return (
    <svg className="cap-viz" viewBox="0 0 240 104" aria-hidden="true" focusable="false">
      {art[kind]}
    </svg>
  );
}

export function CapabilityMap() {
  const [open, setOpen] = useState<number | null>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const pops = useRef<(HTMLDivElement | null)[]>([]);
  const openedAt = useRef(0);

  // Keep the open pane inside the window: slide it sideways, and drop it below when there's no room above
  const place = useCallback((index: number) => {
    const li = items.current[index], pop = pops.current[index];
    if (!li || !pop) return;
    const chip = li.getBoundingClientRect();
    const width = pop.offsetWidth, height = pop.offsetHeight, edge = 16;
    const left = chip.left + chip.width / 2 - width / 2;
    const shift = Math.max(edge - left, Math.min(0, window.innerWidth - edge - (left + width)));
    pop.style.setProperty("--shift", `${shift}px`);
    pop.dataset.side = chip.top - height - 14 < 88 ? "below" : "above";
  }, []);

  useLayoutEffect(() => {
    if (open !== null) place(open);
  }, [open, place]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    const onDown = (e: PointerEvent) => { if (!items.current[open]?.contains(e.target as Node)) setOpen(null); };
    const onMove = () => place(open);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("scroll", onMove, { passive: true });
    window.addEventListener("resize", onMove);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onMove);
      window.removeEventListener("resize", onMove);
    };
  }, [open, place]);

  return (
    <ul className="cap-list" data-active={open !== null ? "" : undefined}>
      {capabilities.map((item, index) => {
        const isOpen = open === index;
        const id = `cap-${index}`;
        return (
          <li
            key={item.label}
            ref={(el) => { items.current[index] = el; }}
            data-open={isOpen ? "" : undefined}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") { openedAt.current = performance.now(); setOpen(index); } }}
            onPointerLeave={(e) => { if (e.pointerType === "mouse") setOpen((cur) => (cur === index ? null : cur)); }}
          >
            <button
              type="button"
              className="cap-chip"
              aria-expanded={isOpen}
              aria-describedby={id}
              onFocus={() => { openedAt.current = performance.now(); setOpen(index); }}
              onBlur={() => setOpen((cur) => (cur === index ? null : cur))}
              onClick={(e) => {
                // A mouse already opened it on hover, and a tap's focus just opened it: keep it open.
                // A later tap, or Enter, toggles.
                const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
                if (mouse || performance.now() - openedAt.current < 400) setOpen(index);
                else setOpen((cur) => (cur === index ? null : index));
              }}
            >
              <span className="cap-dot" aria-hidden="true" />
              {item.label}
            </button>
            <div className="cap-pop glass" id={id} role="tooltip" ref={(el) => { pops.current[index] = el; }}>
              <Viz kind={item.viz} />
              <p className="cap-proof">{item.proof}</p>
              {"figure" in item && (
                <p className="cap-figure"><strong>{item.figure.value}</strong> {item.figure.label}</p>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
