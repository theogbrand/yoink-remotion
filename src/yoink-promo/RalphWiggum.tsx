import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { inter, jetbrains, BG, GREEN, WHITE, DIM, AMBER } from "./fonts";

const LOOP_STEPS = ["Plan", "Implement", "Validate"];

const SCORE_KEYFRAMES = [
  { frame: 80, score: 0.0 },
  { frame: 100, score: 0.3 },
  { frame: 120, score: 0.6 },
  { frame: 140, score: 0.8 },
  { frame: 155, score: 0.95 },
  { frame: 170, score: 1.0 },
];

export const RalphWiggum: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title entrance
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleY = interpolate(frame, [0, 20], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Loop diagram — three nodes in a triangle
  const loopScale = spring({
    frame: frame - 25,
    fps,
    config: { damping: 200 },
    durationInFrames: 20,
  });

  // Rotating highlight around the loop
  const activeStep =
    frame > 60 ? Math.floor((frame - 60) / 20) % 3 : -1;

  // Score display
  let currentScore = 0;
  for (const kf of SCORE_KEYFRAMES) {
    if (frame >= kf.frame) currentScore = kf.score;
  }

  const scoreComplete = currentScore >= 1.0;

  // Success pulse
  const successPulse = scoreComplete
    ? interpolate(
        (frame - 170) % 30,
        [0, 15, 30],
        [1, 1.08, 1],
        { extrapolateRight: "clamp" },
      )
    : 1;

  // "All tests passing" text
  const successOpacity = interpolate(frame, [175, 190], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Bottom subtitle
  const subOpacity = interpolate(frame, [190, 205], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Loop node positions (triangle layout)
  const cx = 700;
  const cy = 420;
  const radius = 140;
  const nodePositions = LOOP_STEPS.map((_, i) => {
    const angle = (i * (2 * Math.PI)) / 3 - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
    };
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BG,
        fontFamily: inter,
      }}
    >
      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 80,
          width: "100%",
          textAlign: "center",
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
        }}
      >
        <div
          style={{
            fontSize: 56,
            fontWeight: 900,
            color: WHITE,
          }}
        >
          The Ralph Wiggum Method
        </div>
        <div
          style={{
            fontSize: 24,
            color: DIM,
            marginTop: 8,
          }}
        >
          Never stop. Never exit. Iterate until done.
        </div>
      </div>

      {/* Loop diagram */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          transform: `scale(${loopScale})`,
        }}
      >
        {/* Connection lines (SVG) */}
        <svg
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
          }}
        >
          {nodePositions.map((pos, i) => {
            const next = nodePositions[(i + 1) % 3];
            return (
              <line
                key={i}
                x1={pos.x}
                y1={pos.y}
                x2={next.x}
                y2={next.y}
                stroke={activeStep === i ? GREEN : "#333"}
                strokeWidth={activeStep === i ? 3 : 1.5}
              />
            );
          })}
          {/* Arrow indicators */}
          {nodePositions.map((pos, i) => {
            const next = nodePositions[(i + 1) % 3];
            const midX = (pos.x + next.x) / 2;
            const midY = (pos.y + next.y) / 2;
            return (
              <text
                key={`arrow-${i}`}
                x={midX}
                y={midY}
                fill={activeStep === i ? GREEN : "#444"}
                fontSize={20}
                textAnchor="middle"
                dominantBaseline="middle"
              >
                →
              </text>
            );
          })}
        </svg>

        {/* Loop nodes */}
        {LOOP_STEPS.map((step, i) => {
          const pos = nodePositions[i];
          const isActive = activeStep === i;
          return (
            <div
              key={step}
              style={{
                position: "absolute",
                left: pos.x - 70,
                top: pos.y - 28,
                width: 140,
                height: 56,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: isActive ? `${GREEN}22` : "#1a1a1a",
                border: `2px solid ${isActive ? GREEN : "#333"}`,
                borderRadius: 8,
                color: isActive ? GREEN : WHITE,
                fontWeight: 700,
                fontSize: 20,
                fontFamily: jetbrains,
              }}
            >
              {step}
            </div>
          );
        })}
      </div>

      {/* Score counter */}
      <div
        style={{
          position: "absolute",
          right: 180,
          top: 350,
          textAlign: "center",
          transform: `scale(${successPulse})`,
        }}
      >
        <div style={{ color: DIM, fontSize: 18, marginBottom: 8 }}>
          Test Score
        </div>
        <div
          style={{
            fontFamily: jetbrains,
            fontSize: 72,
            fontWeight: 700,
            color: scoreComplete ? GREEN : WHITE,
            textShadow: scoreComplete
              ? `0 0 30px ${GREEN}66`
              : "none",
          }}
        >
          {currentScore.toFixed(1)}
        </div>

        {/* Progress bar */}
        <div
          style={{
            width: 200,
            height: 8,
            backgroundColor: "#222",
            borderRadius: 4,
            marginTop: 12,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${currentScore * 100}%`,
              height: "100%",
              backgroundColor: scoreComplete ? GREEN : AMBER,
              borderRadius: 4,
            }}
          />
        </div>
      </div>

      {/* Success message */}
      <div
        style={{
          position: "absolute",
          bottom: 160,
          width: "100%",
          textAlign: "center",
          opacity: successOpacity,
        }}
      >
        <span
          style={{
            fontSize: 36,
            fontWeight: 700,
            color: GREEN,
            textShadow: `0 0 20px ${GREEN}44`,
          }}
        >
          ✓ All tests passing
        </span>
      </div>

      {/* Subtitle */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          width: "100%",
          textAlign: "center",
          opacity: subOpacity,
        }}
      >
        <span style={{ fontSize: 20, color: DIM }}>
          Self-sustaining iteration — the agent keeps going until every
          test passes
        </span>
      </div>
    </AbsoluteFill>
  );
};
