import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { inter, jetbrains, BG, GREEN, WHITE, DIM, AMBER } from "./fonts";

const AGENTS = [
  {
    name: "test-discoverer",
    desc: "Finds relevant existing tests",
    color: GREEN,
  },
  {
    name: "test-generator",
    desc: "Writes comprehensive new tests",
    color: GREEN,
  },
  {
    name: "decomp-evaluator",
    desc: "Keep or decompose?",
    color: AMBER,
  },
  {
    name: "decomp-implementer",
    desc: "Builds replacements iteratively",
    color: AMBER,
  },
];

// Entry directions: top, right, bottom, left
const ENTRY_OFFSETS = [
  { x: 0, y: -60 },
  { x: 60, y: 0 },
  { x: 0, y: 60 },
  { x: -60, y: 0 },
];

export const Architecture: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Plugin badge
  const badgeOpacity = interpolate(frame, [110, 130], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BG,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: inter,
      }}
    >
      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 120,
          width: "100%",
          textAlign: "center",
          opacity: titleOpacity,
        }}
      >
        <div
          style={{
            fontSize: 52,
            fontWeight: 900,
            color: WHITE,
          }}
        >
          4 Specialized Subagents
        </div>
      </div>

      {/* Agent cards grid */}
      <div
        style={{
          display: "flex",
          gap: 28,
          flexWrap: "wrap",
          justifyContent: "center",
          maxWidth: 1200,
        }}
      >
        {AGENTS.map((agent, i) => {
          const cardStart = 25 + i * 18;
          const s = spring({
            frame: frame - cardStart,
            fps,
            config: { damping: 15, stiffness: 200 },
            durationInFrames: 18,
          });
          const offset = ENTRY_OFFSETS[i];
          const x = interpolate(s, [0, 1], [offset.x, 0]);
          const y = interpolate(s, [0, 1], [offset.y, 0]);
          const opacity = interpolate(s, [0, 0.3], [0, 1], {
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={agent.name}
              style={{
                opacity,
                transform: `translate(${x}px, ${y}px)`,
                width: 260,
                padding: "28px 24px",
                backgroundColor: "#1a1a1a",
                border: `1px solid ${agent.color}44`,
                borderRadius: 12,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: jetbrains,
                  fontSize: 17,
                  fontWeight: 700,
                  color: agent.color,
                  marginBottom: 12,
                }}
              >
                {agent.name}
              </div>
              <div
                style={{
                  fontSize: 16,
                  color: DIM,
                  lineHeight: 1.4,
                }}
              >
                {agent.desc}
              </div>
            </div>
          );
        })}
      </div>

      {/* Plugin badge */}
      <div
        style={{
          position: "absolute",
          bottom: 140,
          width: "100%",
          textAlign: "center",
          opacity: badgeOpacity,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            padding: "12px 32px",
            backgroundColor: "#1a1a1a",
            border: `1px solid ${GREEN}44`,
            borderRadius: 8,
            color: WHITE,
            fontSize: 22,
            fontWeight: 700,
            gap: 8,
          }}
        >
          Built as a{" "}
          <span style={{ color: GREEN }}>Claude Code Plugin</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
