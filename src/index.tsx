import React from "react";
import {Composition, registerRoot} from "remotion";
import {SyncedSubtitlesTest} from "./lib-test/SyncedSubtitlesTest";
import {TerminalMockTest} from "./lib-test/TerminalMockTest";
import {OverlaysTest} from "./lib-test/OverlaysTest";

const Root: React.FC = () => <React.Fragment>
  <Composition id="SyncedSubtitlesTest" component={SyncedSubtitlesTest} width={1080} height={1920} fps={30} durationInFrames={120}/>
  <Composition id="TerminalMockTest" component={TerminalMockTest} width={1080} height={1920} fps={30} durationInFrames={120}/>
  <Composition id="OverlaysTest" component={OverlaysTest} width={1080} height={1920} fps={30} durationInFrames={60}/>
</React.Fragment>;
registerRoot(Root);
