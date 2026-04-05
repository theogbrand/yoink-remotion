import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { jetbrains, DARK_BG } from "./fonts";

export const TerminalWindow: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    config: { damping: 200 },
    durationInFrames: 15,
  });

  return (
    <div
      style={{
        width: 1400,
        transform: `scale(${scale})`,
        borderRadius: 12,
        overflow: "hidden",
        border: "1px solid #333",
        boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
      }}
    >
      {/* Title bar */}
      <div
        style={{
          height: 44,
          backgroundColor: "#1a1a1a",
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          gap: 8,
        }}
      >
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: 6,
            backgroundColor: "#ff5f56",
          }}
        />
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: 6,
            backgroundColor: "#ffbd2e",
          }}
        />
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: 6,
            backgroundColor: "#27c93f",
          }}
        />
      </div>
      {/* Terminal body */}
      <div
        style={{
          backgroundColor: DARK_BG,
          padding: 32,
          fontFamily: jetbrains,
          fontSize: 22,
          lineHeight: 1.7,
          color: "#e0e0e0",
          minHeight: 400,
        }}
      >
        {children}
      </div>
    </div>
  );
};

// Typing animation helper
export const useTypedText = (
  text: string,
  startFrame: number,
  charsPerFrame = 0.8,
): string => {
  const frame = useCurrentFrame();
  const elapsed = Math.max(0, frame - startFrame);
  const chars = Math.min(text.length, Math.floor(elapsed * charsPerFrame));
  return text.slice(0, chars);
};
