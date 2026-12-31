import sheet from "../content/sticker-sheet.json" with { type: "json" };

export const sheetSrc = `/art/${sheet.sheet.src.replace(/\.png$/, ".webp")}`;

/** Cutouts are kept per version so a later set never replaces an earlier one. */
export const stickerSrc = (id: string) => `/stickers/v${sheet.version}/${id}.webp`;

export const portraitWidths = [640, 960];

export function portraitImage(portrait: { src: string; width: number }) {
  const smaller = portraitWidths.map(
    (width) => `${portrait.src.replace(/\.webp$/, `-${width}.webp`)} ${width}w`,
  );
  return {
    srcset: [...smaller, `${portrait.src} ${portrait.width}w`].join(", "),
    sizes: "(max-width: 720px) min(80vw, 320px), 320px",
  };
}
