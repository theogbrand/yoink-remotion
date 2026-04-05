import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BG, GREEN, AMBER, DIM, WHITE, inter, jetbrains } from "./fonts";

type Dep = {
  name: string;
  action: "KEEP" | "DECOMPOSE";
  reason: string;
};

const DEPS: Dep[] = [
  { name: "httpx", action: "KEEP", reason: "Foundational primitive" },
  { name: "pydantic", action: "KEEP", reason: "Foundational primitive" },
  { name: "openai", action: "DECOMPOSE", reason: "API wrapper" },
  { name: "tiktoken", action: "DECOMPOSE", reason: "Utility" },
];

const DECOMPOSE_DEPS = DEPS.filter((d) => d.action === "DECOMPOSE");
const LOOP_STEPS = ["Plan", "Implement", "Validate"];

// Phase B starts at this frame
const RALPH_START = 165;

// Loop timing
const STEP_FRAMES = 8; // frames per Plan/Implement/Validate step
const CYCLES_PER_PKG = 3;
const PKG_DURATION = CYCLES_PER_PKG * STEP_FRAMES * 3; // 72 frames

// Sequential package processing (ralphFrame-relative)
const PKG_PHASES = [
  { start: 20, done: 20 + PKG_DURATION },   // openai: 20–92
  { start: 100, done: 100 + PKG_DURATION },  // tiktoken: 100–172
];
const ALL_DONE = PKG_PHASES[1].done + 3; // 175

// Score only jumps at Validate steps: 0 → 0.4 → 0.7 → 1.0
const SCORE_STEPS = [0, 0.4, 0.7, 1.0];

const scoreForPhase = (
  ralphFrame: number,
  start: number,
  done: number,
): number => {
  if (ralphFrame < start) return 0;
  if (ralphFrame >= done) return 1;
  const stepIndex = Math.floor((ralphFrame - start) / STEP_FRAMES);
  const completedValidates = Math.floor((stepIndex + 1) / 3);
  return SCORE_STEPS[Math.min(completedValidates, SCORE_STEPS.length - 1)];
};

export const PhaseDecompose: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // --- Phase A: Dependency Evaluation (frames 0–RALPH_START) ---

  const headerOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rootScale = spring({
    frame: frame - 15,
    fps,
    config: { damping: 200 },
    durationInFrames: 15,
  });

  const evalOpacity = interpolate(
    frame,
    [RALPH_START, RALPH_START + 20],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // --- Phase B: Ralph Loop (frames RALPH_START → end) ---

  const ralphFrame = Math.max(0, frame - RALPH_START);
  const ralphOpacity = interpolate(
    frame,
    [RALPH_START, RALPH_START + 20],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Which package index is active? (-1 = none yet, 0 = openai, 1 = tiktoken)
  const activePkgIdx =
    ralphFrame < PKG_PHASES[0].start
      ? -1
      : ralphFrame < PKG_PHASES[1].start
        ? 0
        : 1;

  // Per-package state
  const pkgStates = PKG_PHASES.map((phase, i) => {
    const done = ralphFrame >= phase.done;
    const active = activePkgIdx === i && !done;
    const score = scoreForPhase(ralphFrame, phase.start, phase.done);
    return { done, active, score };
  });

  // Current displayed score = the active package's score
  const currentScore =
    activePkgIdx >= 0 ? pkgStates[activePkgIdx].score : 0;
  // Loop cycling: runs only while a package is actively being processed
  const loopRunning =
    activePkgIdx >= 0 && pkgStates[activePkgIdx].active;
  const activeStep = loopRunning
    ? Math.floor(
        (ralphFrame - PKG_PHASES[activePkgIdx].start) / STEP_FRAMES,
      ) % 3
    : -1;

  // Success pulse on score when current package hits 1.0
  const currentPkgDone =
    activePkgIdx >= 0 && pkgStates[activePkgIdx].done;
  const successPulse = currentPkgDone
    ? interpolate(
        (ralphFrame - PKG_PHASES[activePkgIdx].done) % 30,
        [0, 15, 30],
        [1, 1.06, 1],
        { extrapolateRight: "clamp" },
      )
    : 1;

  // "All tests passing" fades in after both packages complete
  const successOpacity = interpolate(
    ralphFrame,
    [ALL_DONE + 5, ALL_DONE + 20],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: BG, fontFamily: inter }}>
      {/* === Phase A: Dependency Evaluation === */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          opacity: evalOpacity,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            color: GREEN,
            fontWeight: 700,
            fontSize: 28,
            opacity: headerOpacity,
            marginBottom: 40,
            fontFamily: jetbrains,
            width: 1400,
          }}
        >
          [3] /decompose
        </div>

        <div
          style={{
            transform: `scale(${rootScale})`,
            padding: "12px 32px",
            backgroundColor: "#1a1a1a",
            border: `2px solid ${GREEN}`,
            borderRadius: 8,
            color: GREEN,
            fontWeight: 700,
            fontSize: 24,
            fontFamily: jetbrains,
            marginBottom: 48,
          }}
        >
          litellm
        </div>

        <div
          style={{
            display: "flex",
            gap: 24,
            justifyContent: "center",
          }}
        >
          {DEPS.map((dep, i) => {
            const depStart = 40 + i * 25;
            const cardScale = spring({
              frame: frame - depStart,
              fps,
              config: { damping: 15, stiffness: 200 },
              durationInFrames: 15,
            });
            const badgeStart = depStart + 15;
            const badgeOpacity = interpolate(
              frame,
              [badgeStart, badgeStart + 8],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );
            const isKeep = dep.action === "KEEP";
            const color = isKeep ? GREEN : AMBER;

            return (
              <div
                key={dep.name}
                style={{
                  transform: `scale(${cardScale})`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <div
                  style={{
                    width: 2,
                    height: 24,
                    backgroundColor: "#333",
                  }}
                />
                <div
                  style={{
                    padding: "16px 24px",
                    backgroundColor: "#1a1a1a",
                    border: `1px solid #333`,
                    borderRadius: 8,
                    textAlign: "center",
                    minWidth: 180,
                  }}
                >
                  <div
                    style={{
                      fontFamily: jetbrains,
                      fontSize: 20,
                      fontWeight: 700,
                      color: WHITE,
                      marginBottom: 8,
                    }}
                  >
                    {dep.name}
                  </div>
                  <div
                    style={{
                      opacity: badgeOpacity,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <div
                      style={{
                        padding: "4px 12px",
                        backgroundColor: `${color}22`,
                        border: `1px solid ${color}`,
                        borderRadius: 4,
                        color,
                        fontWeight: 700,
                        fontSize: 14,
                      }}
                    >
                      {dep.action}
                    </div>
                    <div style={{ color: DIM, fontSize: 13 }}>
                      {dep.reason}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* === Phase B: Ralph Loop === */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          opacity: ralphOpacity,
        }}
      >
        {/* Title */}
        <div
          style={{
            position: "absolute",
            top: 80,
            width: "100%",
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 44, fontWeight: 900, color: WHITE }}>
            Ralph Loop: Plan → Implement → Validate
          </div>
          <div style={{ fontSize: 20, color: DIM, marginTop: 8 }}>
            Each decomposed dependency is reimplemented iteratively until
            all tests pass
          </div>
        </div>

        {/* Packages being processed */}
        <div
          style={{
            position: "absolute",
            top: 200,
            width: "100%",
            display: "flex",
            justifyContent: "center",
            gap: 20,
          }}
        >
          {DECOMPOSE_DEPS.map((dep, i) => {
            const { done, active } = pkgStates[i];
            const color = done ? GREEN : active ? AMBER : DIM;
            return (
              <div
                key={dep.name}
                style={{
                  padding: "10px 28px",
                  backgroundColor: done
                    ? `${GREEN}22`
                    : active
                      ? `${AMBER}22`
                      : "#1a1a1a",
                  border: `2px solid ${color}`,
                  borderRadius: 8,
                  fontFamily: jetbrains,
                  fontSize: 22,
                  fontWeight: 700,
                  color,
                }}
              >
                {done && "✓ "}
                {dep.name}
              </div>
            );
          })}
        </div>

        {/* Loop steps */}
        <div
          style={{
            position: "absolute",
            top: 340,
            width: "100%",
            display: "flex",
            justifyContent: "center",
            gap: 16,
            alignItems: "center",
          }}
        >
          {LOOP_STEPS.map((step, i) => {
            const isActive = activeStep === i;
            const nodeScale = spring({
              frame: ralphFrame - 10,
              fps,
              config: { damping: 200 },
              durationInFrames: 15,
            });
            return (
              <div
                key={step}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <div
                  style={{
                    transform: `scale(${nodeScale})`,
                    padding: "14px 28px",
                    backgroundColor: isActive ? `${GREEN}22` : "#1a1a1a",
                    border: `2px solid ${isActive ? GREEN : "#333"}`,
                    borderRadius: 8,
                    color: isActive ? GREEN : WHITE,
                    fontWeight: 700,
                    fontSize: 22,
                    fontFamily: jetbrains,
                  }}
                >
                  {step}
                </div>
                {i < LOOP_STEPS.length - 1 && (
                  <span
                    style={{
                      color: activeStep === i ? GREEN : "#444",
                      fontSize: 28,
                      fontWeight: 700,
                    }}
                  >
                    →
                  </span>
                )}
              </div>
            );
          })}
          <span
            style={{
              color: activeStep === 2 ? GREEN : "#444",
              fontSize: 22,
              fontWeight: 700,
              marginLeft: 8,
            }}
          >
            ↻
          </span>
        </div>

        {/* Score counter */}
        <div
          style={{
            position: "absolute",
            top: 500,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transform: `scale(${successPulse})`,
          }}
        >
          <div style={{ color: DIM, fontSize: 18, marginBottom: 8 }}>
            Test Score
          </div>
          <div
            style={{
              fontFamily: jetbrains,
              fontSize: 80,
              fontWeight: 700,
              color: currentScore >= 1 ? GREEN : WHITE,
              textShadow: currentScore >= 1
                ? `0 0 30px ${GREEN}66`
                : "none",
            }}
          >
            {currentScore.toFixed(1)}
          </div>
          <div
            style={{
              width: 300,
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
                backgroundColor: currentScore >= 1 ? GREEN : AMBER,
                borderRadius: 4,
              }}
            />
          </div>
        </div>

        {/* All tests passing */}
        <div
          style={{
            position: "absolute",
            bottom: 120,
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
      </div>
    </AbsoluteFill>
  );
};
