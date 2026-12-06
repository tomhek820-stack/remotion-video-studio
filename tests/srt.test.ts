import {describe,it,expect} from "vitest";
import {parseSrt} from "../src/lib/srt";

describe("SRT subtitle parser",()=>{
  it("parses SRT timestamps and multiline Arabic captions",()=>{
    const result=parseSrt("1\n00:00:01,000 --> 00:00:02,500\nمرحبا\nبالعالم",30);
    expect(result).toEqual([{startFrame:30,endFrame:75,text:"مرحبا بالعالم"}]);
  });
  it("sorts cues by start frame and ignores empty blocks",()=>{
    const result=parseSrt("2\n00:00:02,000 --> 00:00:03,000\nSecond\n\n1\n00:00:01,000 --> 00:00:02,000\nFirst",30);
    expect(result.map(cue=>cue.text)).toEqual(["First","Second"]);
  });
  it("rejects invalid frame rates and reversed timestamps",()=>{
    expect(()=>parseSrt("x",0)).toThrow(/fps/);
    expect(()=>parseSrt("1\n00:00:02,000 --> 00:00:01,000\nBad",30)).toThrow(/after start/);
  });
});