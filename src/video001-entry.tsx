import React from "react";
import "@fontsource/noto-naskh-arabic/400.css";
import "@fontsource/noto-naskh-arabic/700.css";
import {Composition, registerRoot} from "remotion";
import {TechCloudVideo, defaultTechCloudProps, TechCloudProps} from "./Video001";

const Root: React.FC = () => (
  <Composition
    id="TechCloudVideo"
    component={TechCloudVideo}
    defaultProps={defaultTechCloudProps}
    durationInFrames={defaultTechCloudProps.durationInFrames}
    fps={30}
    width={1080}
    height={1920}
    calculateMetadata={({props}) => {
      const value = props as TechCloudProps;
      return {
        durationInFrames: value.durationInFrames,
        fps: value.fps,
        width: value.width,
        height: value.height
      };
    }}
  />
);
registerRoot(Root);
