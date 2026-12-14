import {
  DEFAULT_YOUTUBE_URLS,
  YT_STORAGE_KEY,
  type DiamondLevel,
} from "../data/learningData";

export type YoutubeMap = Record<DiamondLevel, string>;

export function parseYoutubeId(url: string): string | null {
  if (!url || typeof url !== "string") return null;
  const s = url.trim();
  if (!s) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;

  try {
    const u = new URL(s);
    const host = u.hostname.replace(/^www\./, "");
    if (host === "youtu.be") {
      const id = u.pathname.split("/").filter(Boolean)[0];
      return id && id.length === 11 ? id : null;
    }
    if (host.includes("youtube.com") || host.includes("youtube-nocookie.com")) {
      const v = u.searchParams.get("v");
      if (v && v.length === 11) return v;
      const parts = u.pathname.split("/").filter(Boolean);
      const idx = parts.findIndex((p) => ["embed", "shorts", "v"].includes(p));
      if (idx !== -1 && parts[idx + 1] && parts[idx + 1].length === 11) {
        return parts[idx + 1];
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function getYoutubeMap(): YoutubeMap {
  let saved: Partial<Record<string, string>> = {};
  try {
    saved = JSON.parse(localStorage.getItem(YT_STORAGE_KEY) || "{}");
  } catch {
    saved = {};
  }
  return {
    1: (saved[1] ?? DEFAULT_YOUTUBE_URLS[1] ?? "").trim(),
    5: (saved[5] ?? DEFAULT_YOUTUBE_URLS[5] ?? "").trim(),
    7: (saved[7] ?? DEFAULT_YOUTUBE_URLS[7] ?? "").trim(),
  };
}

export function saveYoutubeMap(map: YoutubeMap) {
  localStorage.setItem(YT_STORAGE_KEY, JSON.stringify(map));
}

export function clearYoutubeMap() {
  localStorage.removeItem(YT_STORAGE_KEY);
}
