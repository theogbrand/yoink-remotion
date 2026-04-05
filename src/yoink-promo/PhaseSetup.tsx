import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { TerminalWindow } from "./TerminalWindow";
import { BG, GREEN, DIM, WHITE } from "./fonts";

const TREE_LINES = [
  "yoink_litellm/",
  "├── __init__.py",
  "├── tests/",
  "│   ├── discovered/",
  "│   └── generated/",
  "└── pyproject.toml",
];

const SPINNER_CHARS = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];

export const PhaseSetup: React.FC = () => {
  const frame = useCurrentFrame();

  // Header
  const headerOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Cloning line with spinner
  const cloneStart = 20;
  const cloneOpacity = interpolate(frame, [cloneStart, cloneStart + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const spinnerChar = SPINNER_CHARS[Math.floor(frame / 3) % SPINNER_CHARS.length];
  const cloneDone = frame > 55;

  // Tree lines appear one by one
  const treeStart = 60;
  const treeLineDelay = 8;

  // Success message
  const successOpacity = interpolate(
    frame,
    [treeStart + TREE_LINES.length * treeLineDelay + 10, treeStart + TREE_LINES.length * treeLineDelay + 25],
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
          [1] /setup
        </div>

        {/* Cloning line */}
        <div style={{ opacity: cloneOpacity, marginBottom: 20 }}>
          {!cloneDone && (
            <span style={{ color: GREEN }}>{spinnerChar} </span>
          )}
          {cloneDone && <span style={{ color: GREEN }}>✓ </span>}
          <span style={{ color: DIM }}>
            Cloning github.com/BerriAI/litellm...
          </span>
          {cloneDone && <span style={{ color: GREEN }}> done</span>}
        </div>

        {/* Directory tree */}
        <div style={{ marginLeft: 16 }}>
          {TREE_LINES.map((line, i) => {
            const lineStart = treeStart + i * treeLineDelay;
            const opacity = interpolate(
              frame,
              [lineStart, lineStart + 6],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
            const isDir =
              line.endsWith("/") || line.includes("tests/");
            return (
              <div
                key={i}
                style={{
                  opacity,
                  color: isDir ? GREEN : WHITE,
                }}
              >
                {line}
              </div>
            );
          })}
        </div>

        {/* Success */}
        <div
          style={{
            marginTop: 24,
            opacity: successOpacity,
            color: GREEN,
            fontWeight: 700,
          }}
        >
          ✓ Replacement package scaffolded
        </div>
      </TerminalWindow>
    </AbsoluteFill>
  );
};
