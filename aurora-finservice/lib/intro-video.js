const FALLBACK_YOUTUBE_ID = "fTTGALaRZoc";

function extractYouTubeId(url) {
  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
  );
  return match?.[1] ?? null;
}

/** @returns {{ kind: "embed" | "file"; src: string }} */
export function resolveIntroVideo(url) {
  const trimmed = url?.trim() ?? "";

  if (!trimmed) {
    return {
      kind: "embed",
      src: `https://www.youtube.com/embed/${FALLBACK_YOUTUBE_ID}`,
    };
  }

  const youtubeId = extractYouTubeId(trimmed);
  if (youtubeId) {
    return {
      kind: "embed",
      src: `https://www.youtube.com/embed/${youtubeId}`,
    };
  }

  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed)) {
    return { kind: "file", src: trimmed };
  }

  return {
    kind: "embed",
    src: `https://www.youtube.com/embed/${FALLBACK_YOUTUBE_ID}`,
  };
}
