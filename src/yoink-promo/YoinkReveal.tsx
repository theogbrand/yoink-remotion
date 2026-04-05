import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { inter, BG, GREEN, WHITE, DIM } from "./fonts";

export const YoinkReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // YOINK scale entrance with spring
  const titleScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 200 },
    durationInFrames: 20,
  });

  // Glitch effect — rapid x-offset flicker for first 15 frames
  const glitchX =
    frame < 15
      ? Math.sin(frame * 7) * interpolate(frame, [0, 15], [12, 0], {
          extrapolateRight: "clamp",
        })
      : 0;

  const glitchOpacity = frame < 15 ? (frame % 3 === 0 ? 0.7 : 1) : 1;

  // Subtitle fade
  const subtitleOpacity = interpolate(frame, [25, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subtitleY = interpolate(frame, [25, 45], [15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Tagline fade
  const taglineOpacity = interpolate(frame, [45, 65], [0, 1], {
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
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
        }}
      >
        {/* YOINK title */}
        <div
          style={{
            fontFamily: inter,
            fontSize: 160,
            fontWeight: 900,
            color: GREEN,
            transform: `scale(${titleScale}) translateX(${glitchX}px)`,
            opacity: glitchOpacity,
            textShadow: `0 0 40px ${GREEN}44, 0 0 80px ${GREEN}22`,
            letterSpacing: -4,
          }}
        >
          YOINK
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontFamily: inter,
            fontSize: 28,
            fontWeight: 400,
            color: DIM,
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleY}px)`,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          You Only Implement Native Knowledge
        </div>

        {/* Tagline */}
        <div
          style={{
            fontFamily: inter,
            fontSize: 36,
            fontWeight: 700,
            color: WHITE,
            opacity: taglineOpacity,
            marginTop: 12,
          }}
        >
          An AI agent that removes complex dependencies by
          reimplementing only what you need.
        </div>
      </div>
    </AbsoluteFill>
  );
};
