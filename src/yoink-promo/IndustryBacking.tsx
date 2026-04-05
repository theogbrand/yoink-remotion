import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { inter, BG, GREEN, WHITE, DIM } from "./fonts";

const QUOTES = [
  {
    text: "Time to re-evaluate the belief that dependencies are good.",
    author: "Andrej Karpathy",
  },
  {
    text: "Agents reason better from reimplemented functionality they have full visibility into.",
    author: "OpenAI Harness Engineering",
  },
];

export const IndustryBacking: React.FC = () => {
  const frame = useCurrentFrame();

  // Quote 1
  const q1Opacity = interpolate(frame, [10, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const q1Y = interpolate(frame, [10, 30], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Quote 2
  const q2Opacity = interpolate(frame, [65, 85], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const q2Y = interpolate(frame, [65, 85], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Bottom tagline
  const tagOpacity = interpolate(frame, [115, 135], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const quoteAnims = [
    { opacity: q1Opacity, y: q1Y },
    { opacity: q2Opacity, y: q2Y },
  ];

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
          gap: 60,
          maxWidth: 1100,
          padding: "0 80px",
        }}
      >
        {QUOTES.map((quote, i) => (
          <div
            key={i}
            style={{
              opacity: quoteAnims[i].opacity,
              transform: `translateY(${quoteAnims[i].y}px)`,
            }}
          >
            <div
              style={{
                color: DIM,
                fontSize: 48,
                lineHeight: 1,
                marginBottom: -8,
              }}
            >
              "
            </div>
            <div
              style={{
                fontSize: 32,
                fontWeight: 400,
                color: WHITE,
                lineHeight: 1.5,
                fontStyle: "italic",
              }}
            >
              {quote.text}
            </div>
            <div
              style={{
                fontSize: 20,
                color: DIM,
                marginTop: 12,
              }}
            >
              — {quote.author}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom tagline */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          width: "100%",
          textAlign: "center",
          opacity: tagOpacity,
        }}
      >
        <span
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: GREEN,
            textShadow: `0 0 20px ${GREEN}33`,
          }}
        >
          YOINK makes this accessible to anyone.
        </span>
      </div>
    </AbsoluteFill>
  );
};
