import { AbsoluteFill, Series } from "remotion";
import { YoinkReveal } from "./YoinkReveal";
import { TheCommand } from "./TheCommand";
import { PhaseSetup } from "./PhaseSetup";
import { PhaseCurateTests } from "./PhaseCurateTests";
import { PhaseDecompose } from "./PhaseDecompose";
import { CTA } from "./CTA";
import { BG } from "./fonts";

const SCENES = {
  reveal: 90, // 3s
  command: 150, // 5s
  setup: 150, // 5s
  curateTests: 180, // 6s
  decompose: 360, // 12s (includes Ralph loop)
  cta: 120, // 4s
};

// Total: 930 frames = 31s
export const TOTAL_DURATION = Object.values(SCENES).reduce(
  (a, b) => a + b,
  0,
);

export const YoinkPromo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <Series>
        <Series.Sequence durationInFrames={SCENES.reveal}>
          <YoinkReveal />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.command}>
          <TheCommand />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.setup}>
          <PhaseSetup />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.curateTests}>
          <PhaseCurateTests />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.decompose}>
          <PhaseDecompose />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.cta}>
          <CTA />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
