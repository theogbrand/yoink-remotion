import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { inter, BG, GREEN, WHITE, DIM } from "./fonts";

const ITEMS = [
  "npm support coming soon",
  "Upstream change tracking for yoinked code",
  "Fair attribution mechanisms for original packages",
];

export const WhatsNext: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title
  const titleOpacity = interpolate(frame, [0, 18], [0, 1], {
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
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 36,
          maxWidth: 900,
        }}
      >
        <div
          style={{
            fontSize: 52,
            fontWeight: 900,
            color: WHITE,
            opacity: titleOpacity,
            marginBottom: 16,
          }}
        >
          What's Next
        </div>

        {ITEMS.map((item, i) => {
          const itemStart = 25 + i * 22;
          const s = spring({
            frame: frame - itemStart,
            fps,
            config: { damping: 200 },
            durationInFrames: 15,
          });
          const x = interpolate(s, [0, 1], [40, 0]);
          const opacity = interpolate(s, [0, 0.3], [0, 1], {
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={i}
              style={{
                opacity,
                transform: `translateX(${x}px)`,
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: GREEN,
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontSize: 30,
                  color: DIM,
                }}
              >
                {item}
              </span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
