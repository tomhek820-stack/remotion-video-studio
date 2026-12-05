export type SubtitleCue = {
  startFrame: number;
  endFrame: number;
  text: string;
};

export type StudioVideoProps = {
  title: string;
  eyebrow: string;
  accentColor: string;
  backgroundColor: string;
  subtitleCues: SubtitleCue[];
  audioFile: string | null;
};

export const defaultVideoProps: StudioVideoProps = {
  title: "حوّل أفكارك إلى فيديو",
  eyebrow: "أبو محمد تك  •  استوديو الإنتاج",
  accentColor: "#00D5FF",
  backgroundColor: "#050914",
  subtitleCues: [
    { startFrame: 0, endFrame: 88, text: "من فكرة بسيطة تبدأ الحكاية" },
    { startFrame: 88, endFrame: 205, text: "مشاهد متحركة، نص واضح، وإيقاع بصري" },
    { startFrame: 205, endFrame: 300, text: "اصنع محتوى يترك أثراً" }
  ],
  audioFile: null
};
