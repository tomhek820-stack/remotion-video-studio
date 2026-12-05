import React from "react";
import {Composition} from "remotion";
import {Video} from "./Video";
import {SmokeTest} from "./SmokeTest";
import {defaultVideoProps} from "./types";
import {VIDEO_PRESETS} from "./config/compositions";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="MainComposition"
      component={Video}
      durationInFrames={VIDEO_PRESETS.landscape.durationInFrames}
      fps={VIDEO_PRESETS.landscape.fps}
      width={VIDEO_PRESETS.landscape.width}
      height={VIDEO_PRESETS.landscape.height}
      defaultProps={defaultVideoProps}
    />
    <Composition
      id="VerticalShort"
      component={Video}
      durationInFrames={VIDEO_PRESETS.vertical.durationInFrames}
      fps={VIDEO_PRESETS.vertical.fps}
      width={VIDEO_PRESETS.vertical.width}
      height={VIDEO_PRESETS.vertical.height}
      defaultProps={{
        ...defaultVideoProps,
        title: "اصنع محتوى يلفت الانتباه",
        eyebrow: "أبو محمد تك • فيديو عمودي"
      }}
    />
    <Composition
      id="SmokeTest"
      component={SmokeTest}
      durationInFrames={VIDEO_PRESETS.smoke.durationInFrames}
      fps={VIDEO_PRESETS.smoke.fps}
      width={VIDEO_PRESETS.smoke.width}
      height={VIDEO_PRESETS.smoke.height}
    />
  </>
);