import React from "react";
import {Audio, staticFile} from "remotion";

type Props = {src: string | null; volume?: number};

const TypedAudio = Audio as unknown as React.FC<{src: string; volume: number}>;

export const AudioTrack: React.FC<Props> = ({src, volume = 1}) => {
  if (!src) return null;
  return <TypedAudio src={staticFile(src)} volume={volume}/>;
};
