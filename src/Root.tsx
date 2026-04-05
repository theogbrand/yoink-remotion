import "./index.css";
import { Composition } from "remotion";
import { YoinkPromo, TOTAL_DURATION } from "./yoink-promo/YoinkPromo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="YoinkPromo"
        component={YoinkPromo}
        durationInFrames={TOTAL_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
