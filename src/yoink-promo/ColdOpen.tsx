import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { inter, jetbrains, BG, RED, WHITE, DIM } from "./fonts";

export const ColdOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Red pulse overlay
  const pulseOpacity = interpolate(
    frame % (fps / 2),
    [0, fps / 4, fps / 2],
    [0.02, 0.08, 0.02],
    { extrapolateRight: "clamp" },
  );

  // "5 supply chain attacks." — fade in at 0.5s
  const headlineOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headlineY = interpolate(frame, [15, 35], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // "2 weeks." — fade in at 1.5s
  const subOpacity = interpolate(frame, [45, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Package names — letter by letter
  const packages = ["LiteLLM", "Axios"];
  const packageStart = 65;
  const charsPerFrame = 0.5;

  // Bottom text
  const bottomOpacity = interpolate(frame, [90, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BG,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Red pulse overlay */}
      <AbsoluteFill
        style={{
          backgroundColor: RED,
          opacity: pulseOpacity,
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        {/* Main headline */}
        <div
          style={{
            fontFamily: inter,
            fontSize: 72,
            fontWeight: 900,
            color: WHITE,
            opacity: headlineOpacity,
            transform: `translateY(${headlineY}px)`,
          }}
        >
          5 supply chain attacks.
        </div>

        {/* "2 weeks" */}
        <div
          style={{
            fontFamily: inter,
            fontSize: 72,
            fontWeight: 900,
            color: RED,
            opacity: subOpacity,
          }}
        >
          2 weeks.
        </div>

        {/* Package names */}
        <div
          style={{
            display: "flex",
            gap: 48,
            marginTop: 24,
          }}
        >
          {packages.map((pkg, i) => {
            const start = packageStart + i * 20;
            const chars = Math.floor(
              Math.max(0, (frame - start) * charsPerFrame),
            );
            const visible = pkg.slice(0, Math.min(chars, pkg.length));
            return (
              <div
                key={pkg}
                style={{
                  fontFamily: jetbrains,
                  fontSize: 48,
                  fontWeight: 700,
                  color: RED,
                  textShadow: `0 0 20px ${RED}66`,
                  minWidth: 200,
                }}
              >
                {visible}
                {chars < pkg.length && chars > 0 && (
                  <span style={{ opacity: frame % 8 < 4 ? 1 : 0 }}>▌</span>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom text */}
        <div
          style={{
            fontFamily: inter,
            fontSize: 32,
            color: DIM,
            opacity: bottomOpacity,
            marginTop: 32,
          }}
        >
          Packages you install without thinking twice.
        </div>
      </div>
    </AbsoluteFill>
  );
};
