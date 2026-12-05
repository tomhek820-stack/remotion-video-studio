import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {SceneTransition} from "../components/SceneTransition";

type Props = {accentColor: string};

const items = [
  {number: "01", title: "مشاهد مترابطة", detail: "كل لقطة تخدم الفكرة"},
  {number: "02", title: "حركة محسوبة", detail: "توقيت وانتقالات سلسة"},
  {number: "03", title: "هوية متناسقة", detail: "ألوان وخطوط قابلة للتخصيص"}
];

export const FeatureScene: React.FC<Props> = ({accentColor}) => {
  const frame = useCurrentFrame();
  const {width} = useVideoConfig();
  const compact = width < 1200;
  return (
    <SceneTransition durationInFrames={132} direction="up">
      <AbsoluteFill style={{justifyContent: "center", alignItems: "center", padding: compact ? 48 : 100}}>
        <div dir="rtl" style={{width: "100%", maxWidth: 1500}}>
          <div style={{fontSize: compact ? 22 : 28, color: accentColor, fontWeight: 800, marginBottom: 22}}>منظومة إنتاج متكاملة</div>
          <div style={{fontSize: compact ? 48 : 72, color: "white", fontWeight: 900, marginBottom: 54}}>كل تفصيلة تصنع الفرق</div>
          <div style={{display: "flex", gap: compact ? 14 : 26, flexDirection: compact ? "column" : "row"}}>
            {items.map((item, index) => {
              const delay = index * 12;
              const enter = interpolate(frame - delay, [0, 20], [55, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
              const alpha = interpolate(frame - delay, [0, 18], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
              return (
                <div key={item.number} style={{
                  flex: 1, minHeight: compact ? 150 : 250, padding: compact ? 22 : 34,
                  borderRadius: 24, border: "1px solid " + accentColor + "55",
                  background: "linear-gradient(145deg, rgba(18,35,58,.94), rgba(7,13,26,.88))",
                  opacity: alpha, transform: "translateY(" + enter + "px)",
                  boxShadow: "0 18px 50px " + accentColor + "12"
                }}>
                  <div style={{fontSize: compact ? 20 : 24, color: accentColor, fontWeight: 800}}>{item.number}</div>
                  <div style={{fontSize: compact ? 28 : 34, color: "white", fontWeight: 800, marginTop: 18}}>{item.title}</div>
                  <div style={{fontSize: compact ? 19 : 23, color: "#AAB8CB", marginTop: 12}}>{item.detail}</div>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>
    </SceneTransition>
  );
};
