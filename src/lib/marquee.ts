import Marquee from "react-fast-marquee";

// vinext SSR can wrap the package's CommonJS default export.
export const MarqueeTrack =
  "default" in Marquee ? (Marquee.default as typeof Marquee) : Marquee;
