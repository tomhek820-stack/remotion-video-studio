import React from "react";
import "@fontsource/noto-naskh-arabic/400.css";
import "@fontsource/noto-naskh-arabic/700.css";
import {Composition,registerRoot} from "remotion";
import {PaperHistoryVideo,defaultPaperHistoryProps,PaperHistoryProps} from "./Video001";
const Root:React.FC=()=> <Composition id="PaperHistoryVideo" component={PaperHistoryVideo} defaultProps={defaultPaperHistoryProps} durationInFrames={defaultPaperHistoryProps.durationInFrames} fps={30} width={1080} height={1920} calculateMetadata={({props})=>{const p=props as PaperHistoryProps;return{durationInFrames:p.durationInFrames,fps:p.fps,width:p.width,height:p.height}}}/>;
registerRoot(Root);
