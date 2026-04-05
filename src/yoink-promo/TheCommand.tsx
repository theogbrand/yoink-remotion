import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TerminalWindow, useTypedText } from "./TerminalWindow";
import { BG, GREEN, WHITE, DIM } from "./fonts";

const COMMAND =
  '$ /yoink "Replace usage of litellm in @main.py" --url github.com/BerriAI/litellm';

const PHASES = [
  {
    num: "[1]",
    name: "/setup",
    desc: "Clone original library, scaffold replacement package",
  },
  {
    num: "[2]",
    name: "/curate-tests",
    desc: "Generate tests verified against the original tests' expectations",
  },
  {
    num: "[3]",
    name: "/decompose",
    desc: "Decompose dependencies, build iteratively with ralph",
  },
];

export const TheCommand: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const typed = useTypedText(COMMAND, 15, 1.2);
  const commandDone = frame > 15 + COMMAND.length / 1.2;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BG,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <TerminalWindow>
        {/* Command line */}
        <div>
          <span style={{ color: WHITE }}>{typed}</span>
          {!commandDone && (
            <span style={{ opacity: frame % 8 < 4 ? 1 : 0, color: GREEN }}>
              ▌
            </span>
          )}
        </div>

        {/* Phase list */}
        {commandDone && (
          <div style={{ marginTop: 32 }}>
            {PHASES.map((phase, i) => {
              const phaseStart = 15 + COMMAND.length / 1.2 + 8 + i * 15;
              const slideIn = spring({
                frame: frame - phaseStart,
                fps,
                config: { damping: 200 },
                durationInFrames: 12,
              });
              const opacity = interpolate(
                frame,
                [phaseStart, phaseStart + 8],
                [0, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                },
              );
              const x = interpolate(slideIn, [0, 1], [30, 0]);

              return (
                <div
                  key={phase.num}
                  style={{
                    opacity,
                    transform: `translateX(${x}px)`,
                    marginBottom: 12,
                    display: "flex",
                    gap: 12,
                  }}
                >
                  <span style={{ color: DIM, fontWeight: 700 }}>
                    {phase.num}
                  </span>
                  <span style={{ color: GREEN, fontWeight: 700 }}>
                    {phase.name}
                  </span>
                  <span style={{ color: DIM }}>{phase.desc}</span>
                </div>
              );
            })}
          </div>
        )}
      </TerminalWindow>
    </AbsoluteFill>
  );
};
