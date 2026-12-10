export const INDUSTRY_GLYPHS = {
  travel: [
    "M5 15h22v11H5zM9 7h14v8H9z",
    "M4 25h24v3H4zM8 18h4v7H8zm7 0h3v3h-3zm6 0h3v3h-3zM12 9l4-5 4 5z",
  ],
  media: ["M3 8h26v17H3z", "m13 11 9 5.5-9 5.5zM5 27h22v2H5z"],
  logistics: [
    "M3 8h17v15H3zm17 5h5l4 5v5h-9z",
    "M6 11h10v3H6zm0 5h7v2H6zm6 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm14 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
  ],
  energy: ["M12 3h8v9h7L14 29v-10H6z", "m18 4-8 12h7v6l8-10h-7z"],
  mortgage: [
    "M6 14 16 5l10 9v13H6z",
    "m3 14 13-12 13 12-2 2L16 6 5 16zm10 5h6v8h-6z",
  ],
  food: [
    "M4 20h24v2a7 7 0 0 1-7 7H11a7 7 0 0 1-7-7z",
    "M5 18a11 11 0 0 1 22 0H5zm9-12a2 2 0 1 1 4 0h-4z",
  ],
  automotive: [
    "M6 13 9 7h14l3 6 3 4v8H3v-8z",
    "m9 13 2-4h10l2 4zm-3 6h6v3H6zm14 0h6v3h-6zM6 25h4v4H6zm16 0h4v4h-4z",
  ],
  sports: [
    "M9 5h14v9a7 7 0 0 1-14 0V5zm5 16h4v5h-4z",
    "M9 7H4v4a5 5 0 0 0 5 5v-2a3 3 0 0 1-3-3V9h3zm14 0h5v4a5 5 0 0 1-5 5v-2a3 3 0 0 0 3-3V9h-3zM10 26h12v3H10z",
  ],
  finance: [
    "M5 18h5v10H5zm8-5h5v15h-5zm8-6h5v21h-5z",
    "m5 13 8-4 7-5h-3V2h10v8h-2V6l-10 5-9 4zM3 29h26v2H3z",
  ],
  banking: ["M3 7h26v18H3z", "M3 10h26v4H3zm4 8h8v3H7zm13 0h5v3h-5z"],
  aviation: [
    "m14 3 4 1 2 9 8 6v3l-9-2-1 8-2 2-2-2-1-8-9 2v-3l8-6z",
    "m15 5 2 1 1 10 8 4-9-2-1 8-1-8-9 2 8-4z",
  ],
  construction: ["M5 23v-3a11 11 0 0 1 22 0v3z", "M13 8h6v11h-6zM3 23h26v4H3z"],
  education: [
    "M3 9h11l2 3 2-3h11v17H18l-2 2-2-2H3z",
    "M6 13h6v2H6zm0 5h6v2H6zm14-5h6v2h-6zm0 5h6v2h-6zm-5-2h2v9h-2z",
  ],
  oil: [
    "M7 7h18v20H7z",
    "M5 6h22v3H5zm0 19h22v3H5zm11-13c-2 3-4 5-4 7a4 4 0 1 0 8 0c0-2-2-4-4-7z",
  ],
  fintech: ["M7 9h18v20H7z", "M11 3h10v5H11zm4 9h3l-2 5h4l-6 8 1-6h-4z"],
  realEstate: [
    "M5 12h10v16H5zm12-8h10v24H17z",
    "M8 15h4v3H8zm0 6h4v3H8zm12-13h4v3h-4zm0 6h4v3h-4zm0 7h4v7h-4zM3 28h26v2H3z",
  ],
  health: [
    "M7 5c4 0 7 2 9 5 2-3 5-5 9-5 7 0 7 9 3 14-3 4-8 8-12 10-4-2-9-6-12-10C0 14 0 5 7 5z",
    "M13 12h6v4h4v5h-4v4h-6v-4H9v-5h4z",
  ],
  retail: [
    "M6 12h20l3 16H3z",
    "M10 13V9a6 6 0 0 1 12 0v4h-3V9a3 3 0 0 0-6 0v4zM9 22h14v2H9z",
  ],
  school: [
    "M5 13 16 6l11 7v15H5z",
    "M15 3h9v4h-7v3h-2zM8 16h4v4H8zm12 0h4v4h-4zm-7 5h6v7h-6z",
  ],
  college: [
    "M4 12 16 5l12 7v14H4z",
    "M6 14h20v2H6zm3 4h3v7H9zm11 0h3v7h-3zM3 26h26v3H3z",
  ],
  madrasa: [
    "M6 15h20v13H6zM9 15a7 7 0 0 1 14 0z",
    "M15 4h2v4h-2zM3 12h2v16H3zm24 0h2v16h-2zM13 28v-7a3 3 0 0 1 6 0v7z",
  ],
  university: [
    "m2 12 14-7 14 7-14 7z",
    "M8 17l8 4 8-4v6l-8 4-8-4zm19-1h2v9h-2z",
  ],
  portfolio: [
    "M3 6h26v20H3z",
    "M3 6h26v5H3zm4 8h8v9H7zm11 0h7v2h-7zm0 4h7v2h-7zm0 4h5v1h-5z",
  ],
} satisfies Record<string, readonly [string, string]>;
