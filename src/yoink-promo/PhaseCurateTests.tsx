import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { TerminalWindow } from "./TerminalWindow";
import { BG, GREEN, DIM, WHITE, AMBER } from "./fonts";

const DISCOVERED_FILES = [
  "disc_test_completion.py",
  "disc_test_router.py",
  "disc_test_embedding.py",
  "disc_test_streaming.py",
  "disc_test_fallback.py",
];

const GENERATED_LINES = [
  "def test_completion_basic():",
  '    result = completion("gpt-4",...)',
  "    assert result.choices[0]",
  "",
  "def test_router_fallback():",
  "    router = Router(model_list)",
  "    assert router.completion(...)",
];

export const PhaseCurateTests: React.FC = () => {
  const frame = useCurrentFrame();

  // Header
  const headerOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Score bars
  const scoreStart = 120;
  const realScore = interpolate(frame, [scoreStart, scoreStart + 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const emptyScore = interpolate(
    frame,
    [scoreStart + 15, scoreStart + 40],
    [0, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const scoresVisible = interpolate(
    frame,
    [scoreStart - 5, scoreStart + 5],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BG,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <TerminalWindow>
        {/* Phase header */}
        <div
          style={{
            color: GREEN,
            fontWeight: 700,
            fontSize: 28,
            opacity: headerOpacity,
            marginBottom: 24,
          }}
        >
          [2] /curate-tests
        </div>

        {/* Two columns */}
        <div style={{ display: "flex", gap: 48 }}>
          {/* Left: Test Discovery */}
          <div style={{ flex: 1 }}>
            <div
              style={{
                color: AMBER,
                fontWeight: 700,
                fontSize: 18,
                marginBottom: 12,
              }}
            >
              Test Discovery
            </div>
            {DISCOVERED_FILES.map((file, i) => {
              const start = 20 + i * 12;
              const opacity = interpolate(frame, [start, start + 8], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <div
                  key={file}
                  style={{
                    opacity,
                    fontSize: 16,
                    color: DIM,
                    marginBottom: 4,
                  }}
                >
                  <span style={{ color: GREEN }}>→ </span>
                  {file}
                </div>
              );
            })}
          </div>

          {/* Right: Test Generation */}
          <div style={{ flex: 1 }}>
            <div
              style={{
                color: AMBER,
                fontWeight: 700,
                fontSize: 18,
                marginBottom: 12,
              }}
            >
              Test Generation
            </div>
            {GENERATED_LINES.map((line, i) => {
              const start = 30 + i * 8;
              const chars = Math.max(
                0,
                Math.floor((frame - start) * 1.5),
              );
              const visible = line.slice(
                0,
                Math.min(chars, line.length),
              );
              return (
                <div
                  key={i}
                  style={{
                    fontSize: 15,
                    color: line.startsWith("def")
                      ? GREEN
                      : line.startsWith("    assert")
                        ? AMBER
                        : WHITE,
                    minHeight: 22,
                  }}
                >
                  {visible}
                </div>
              );
            })}
          </div>
        </div>

        {/* Score bars */}
        <div style={{ marginTop: 32, opacity: scoresVisible }}>
          {/* Real library score */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 12,
            }}
          >
            <span style={{ color: DIM, fontSize: 16, width: 220 }}>
              Score vs real library:
            </span>
            <div
              style={{
                width: 300,
                height: 24,
                backgroundColor: "#222",
                borderRadius: 4,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${realScore * 100}%`,
                  height: "100%",
                  backgroundColor: GREEN,
                  borderRadius: 4,
                }}
              />
            </div>
            <span
              style={{ color: GREEN, fontWeight: 700, fontSize: 18 }}
            >
              {realScore >= 1 ? "1.0 ✓" : realScore.toFixed(1)}
            </span>
          </div>

          {/* Empty package score */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span style={{ color: DIM, fontSize: 16, width: 220 }}>
              Score vs empty package:
            </span>
            <div
              style={{
                width: 300,
                height: 24,
                backgroundColor: "#222",
                borderRadius: 4,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${emptyScore * 100}%`,
                  height: "100%",
                  backgroundColor: GREEN,
                  borderRadius: 4,
                }}
              />
            </div>
            <span
              style={{ color: GREEN, fontWeight: 700, fontSize: 18 }}
            >
              {frame > scoreStart + 15 ? "0.0 ✓" : "—"}
            </span>
          </div>
        </div>
      </TerminalWindow>
    </AbsoluteFill>
  );
};
