import {describe,expect,it} from "vitest";
import {seededRandom} from "../src/lib/seeded";
import timings from "../src/data/timings.json";

describe("reusable motion primitives",()=>{
  it("produces repeatable seeded sequences",()=>{
    const a=seededRandom(42), b=seededRandom(42);
    expect([a(),a(),a()]).toEqual([b(),b(),b()]);
  });
  it("provides valid increasing Arabic word timings",()=>{
    expect(timings.words.length).toBeGreaterThan(1);
    for(let i=0;i<timings.words.length;i++){
      expect(timings.words[i].word.length).toBeGreaterThan(0);
      expect(timings.words[i].endMs).toBeGreaterThan(timings.words[i].startMs);
      if(i>0) expect(timings.words[i].startMs).toBeGreaterThanOrEqual(timings.words[i-1].startMs);
    }
  });
});
