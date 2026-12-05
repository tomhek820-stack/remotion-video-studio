import React from "react";
import {AbsoluteFill, Sequence} from "remotion";
import {AudioTrack} from "./components/AudioTrack";
import {StudioBackground} from "./components/StudioBackground";
import {SubtitleTrack} from "./components/SubtitleTrack";
import {IntroScene} from "./scenes/IntroScene";
import {FeatureScene} from "./scenes/FeatureScene";
import {OutroScene} from "./scenes/OutroScene";
import {defaultVideoProps, type StudioVideoProps} from "./types";

export const Video: React.FC<Partial<StudioVideoProps>> = (inputProps) => {
  const props = {...defaultVideoProps, ...inputProps};
  return (
    <AbsoluteFill style={{
      backgroundColor: props.backgroundColor,
      color: "white",
      fontFamily: "Arial, Tahoma, sans-serif",
      overflow: "hidden"
    }}>
      <StudioBackground accentColor={props.accentColor} backgroundColor={props.backgroundColor}/>
      <Sequence from={0} durationInFrames={90}>
        <IntroScene title={props.title} eyebrow={props.eyebrow} accentColor={props.accentColor}/>
      </Sequence>
      <Sequence from={78} durationInFrames={132}>
        <FeatureScene accentColor={props.accentColor}/>
      </Sequence>
      <Sequence from={195} durationInFrames={105}>
        <OutroScene accentColor={props.accentColor}/>
      </Sequence>
      <SubtitleTrack cues={props.subtitleCues} accentColor={props.accentColor}/>
      <AudioTrack src={props.audioFile}/>
    </AbsoluteFill>
  );
};