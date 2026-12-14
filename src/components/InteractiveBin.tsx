import { forwardRef } from "react";
import type { TrashCategory } from "../data/learningData";

export interface InteractiveBinProps {
  category: TrashCategory;
  title: string;
  subtitle: string;
  count: number;
  isOpen: boolean;
  isOver: boolean;
  isEating: boolean;
  burstKey: number;
  interactive?: boolean;
  mouthRef: React.RefObject<HTMLSpanElement | null>;
  onSelect?: () => void;
}

const SPARKS = [
  { tx: "-44px", ty: "-34px", rot: "-24deg", delay: "0ms" },
  { tx: "-20px", ty: "-54px", rot: "-10deg", delay: "25ms" },
  { tx: "6px", ty: "-58px", rot: "8deg", delay: "10ms" },
  { tx: "32px", ty: "-46px", rot: "20deg", delay: "35ms" },
  { tx: "48px", ty: "-24px", rot: "32deg", delay: "15ms" },
  { tx: "-34px", ty: "-14px", rot: "-35deg", delay: "40ms" },
];

export const InteractiveBin = forwardRef<HTMLButtonElement, InteractiveBinProps>(
  function InteractiveBin(
    {
      category,
      title,
      subtitle,
      count,
      isOpen,
      isOver,
      isEating,
      burstKey,
      interactive = true,
      mouthRef,
      onSelect,
    },
    ref
  ) {
    const isOrg = category === "organik";

    const palette = isOrg
      ? {
          body: "#65C41C",
          bodyDark: "#4FA412",
          bodyHighlight: "#86DB3E",
          lid: "#78D62B",
          lidTop: "#9BE859",
          rim: "#468D10",
          throat: "#1F4308",
          throatInner: "#142D04",
          badgeAccent: "#468D10",
          sparkA: "#65C41C",
          sparkB: "#BEF264",
        }
      : {
          body: "#7C3AED",
          bodyDark: "#6325D3",
          bodyHighlight: "#9B67F7",
          lid: "#8B5CF6",
          lidTop: "#B192FA",
          rim: "#581DBA",
          throat: "#2E1065",
          throatInner: "#1B083D",
          badgeAccent: "#6D28D9",
          sparkA: "#8B5CF6",
          sparkB: "#DDD6FE",
        };

    const stateClasses = [
      "interactive-bin",
      isOrg ? "is-organik" : "is-anorganik",
      isOpen || isOver ? "is-open" : "",
      isOver ? "is-over" : "",
      isEating ? "is-eat" : "",
      !interactive ? "is-passive" : "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button
        ref={ref}
        type="button"
        className={stateClasses}
        disabled={!interactive}
        onClick={interactive ? onSelect : undefined}
        aria-label={`Tong ${title} (${subtitle})`}
      >
        <span className="bin-visual-stage" aria-hidden="true">
          {/* Drop prompt badge when dragging directly over this bin */}
          {isOver && (
            <span className="bin-drop-callout">Lepas di sini!</span>
          )}

          {/* Floor contact shadow */}
          <span className="bin-floor-shadow" />

          {/* LAYER 1 (z-index: 12): Back rim, dark hollow throat & hinged lid */}
          <span className="bin-back-layer">
            {/* Hinged Lid (opens outward toward the side away from center) */}
            <svg
              className="bin-lid-svg"
              viewBox="0 0 120 44"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Lid Handle */}
              <path
                d="M47 16V10C47 7.23858 49.2386 5 52 5H68C70.7614 5 73 7.23858 73 10V16"
                stroke="#1E1656"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Main Dome Lid */}
              <path
                d="M14 34C14 22.9543 22.9543 14 34 14H86C97.0457 14 106 22.9543 106 34V38H14V34Z"
                fill={palette.lid}
                stroke="#1E1656"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              {/* Specular highlight on dome */}
              <path
                d="M28 21C33 18.5 41 18 49 18H70"
                stroke={palette.lidTop}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Bottom lip of lid */}
              <rect
                x="9"
                y="32"
                width="102"
                height="9"
                rx="4.5"
                fill={palette.body}
                stroke="#1E1656"
                strokeWidth="3.2"
              />
            </svg>

            {/* Dark hollow bin throat visible behind the front lip */}
            <svg
              className="bin-throat-svg"
              viewBox="0 0 120 34"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <ellipse
                cx="60"
                cy="18"
                rx="48"
                ry="12"
                fill={palette.throat}
                stroke="#1E1656"
                strokeWidth="3"
              />
              <ellipse
                cx="60"
                cy="20"
                rx="40"
                ry="8"
                fill={palette.throatInner}
              />
            </svg>
          </span>

          {/* Exact mouth anchor point for parabolic trajectory calculation */}
          <span ref={mouthRef} className="bin-mouth-anchor" />

          {/* LAYER 3 (z-index: 32): Opaque front body that occludes falling trash */}
          <span className="bin-front-layer">
            <svg
              className="bin-body-svg"
              viewBox="0 0 120 96"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Trapezoid front body */}
              <path
                d="M15 11H105L97 83C96.4 88.2 92 92 86.7 92H33.3C28 92 23.6 88.2 23 83L15 11Z"
                fill={palette.body}
                stroke="#1E1656"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              {/* Right side depth shade */}
              <path
                d="M84 12.5H103L95.3 82.6C94.9 86.8 91.5 90.2 87.3 90.5H77L84 12.5Z"
                fill={palette.bodyDark}
                opacity="0.48"
              />
              {/* Left side tactile glossy reflection */}
              <path
                d="M23 22L28.5 76"
                stroke={palette.bodyHighlight}
                strokeWidth="4.5"
                strokeLinecap="round"
                opacity="0.72"
              />
              {/* Top front rim collar */}
              <path
                d="M10 8C10 5.8 11.8 4 14 4H106C108.2 4 110 5.8 110 8V12C110 14.8 107.8 17 105 17H15C12.2 17 10 14.8 10 12V8Z"
                fill={palette.lid}
                stroke="#1E1656"
                strokeWidth="3.2"
              />
              {/* Subtle under-rim shadow */}
              <path
                d="M17 19H103"
                stroke={palette.rim}
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.55"
              />
              {/* Center Emblem Disc */}
              <circle
                cx="60"
                cy="54"
                r="20"
                fill="#FFFFFF"
                stroke="#1E1656"
                strokeWidth="2.8"
              />
              {isOrg ? (
                /* Crisp Leaf Icon for Organik */
                <g>
                  <path
                    d="M50 63C50 51 58 43 70 43C70 55 63 63 50 63Z"
                    fill={palette.body}
                    stroke="#1E1656"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M49 64C53 59 58 54 64 49"
                    stroke="#1E1656"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </g>
              ) : (
                /* Crisp Recycle Arrows Icon for Anorganik */
                <g
                  stroke={palette.badgeAccent}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M55 46L60 42L65 46" />
                  <path d="M60 43V50" />
                  <path d="M68 57L69 63L63 63" />
                  <path d="M68.5 62L62.5 58.5" />
                  <path d="M51 62L52 56L57 59" />
                  <path d="M52 57.5L57.5 61" />
                  <circle
                    cx="60"
                    cy="54.5"
                    r="8.5"
                    stroke="#1E1656"
                    strokeWidth="2"
                    strokeDasharray="11 6"
                  />
                </g>
              )}
            </svg>

            {/* Mini item count badge tucked on the corner of the bin */}
            {count > 0 && (
              <span key={`cnt-${count}`} className="bin-count-badge mono">
                {count}
              </span>
            )}
          </span>

          {/* LAYER 4 (z-index: 40): Burst sparkles & +1 floating toast */}
          {burstKey > 0 && (
            <span key={burstKey} className="bin-fx-layer">
              <span className="bin-plus-toast">
                +1 {isOrg ? "Organik" : "Anorganik"}
              </span>
              {SPARKS.map((sp, i) => (
                <span
                  key={i}
                  className={`bin-spark ${i % 2 === 0 ? "is-a" : "is-b"}`}
                  style={
                    {
                      "--tx": sp.tx,
                      "--ty": sp.ty,
                      "--rot": sp.rot,
                      "--delay": sp.delay,
                      backgroundColor:
                        i % 2 === 0 ? palette.sparkA : palette.sparkB,
                    } as React.CSSProperties
                  }
                />
              ))}
            </span>
          )}
        </span>

        {/* Bin Label Plate */}
        <span className="bin-label-plate">
          <span className="bin-label-title">{title}</span>
          <span className="bin-label-sub">{subtitle}</span>
        </span>
      </button>
    );
  }
);
