import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { inter, jetbrains, BG, GREEN, DIM } from "./fonts";

export const CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 180 },
    durationInFrames: 20,
  });

  const glowIntensity = interpolate(
    frame % 60,
    [0, 30, 60],
    [60, 100, 60],
    { extrapolateRight: "clamp" },
  );

  const urlOpacity = interpolate(frame, [25, 45], [0, 1], {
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
      {/* Radial glow behind text */}
      <div
        style={{
          position: "absolute",
          width: 800,
          height: 400,
          borderRadius: "50%",
          background: `radial-gradient(ellipse, ${GREEN}18 0%, transparent 70%)`,
          filter: `blur(40px)`,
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
        <div
          style={{
            fontSize: 160,
            fontWeight: 900,
            color: GREEN,
            transform: `scale(${titleScale})`,
            textShadow: `0 0 ${glowIntensity}px ${GREEN}66, 0 0 ${glowIntensity * 2}px ${GREEN}33, 0 0 ${glowIntensity * 3}px ${GREEN}11`,
            letterSpacing: -4,
          }}
        >
          YOINK
        </div>

        <div
          style={{
            opacity: urlOpacity,
            fontFamily: jetbrains,
            fontSize: 30,
            color: DIM,
            marginTop: 8,
          }}
        >
          github.com/theogbrand/yoink
        </div>
      </div>
    </AbsoluteFill>
  );
};
