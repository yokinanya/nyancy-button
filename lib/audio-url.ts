export const defaultAudioBaseUrl = "https://s3.yokina.moe";

function trimTrailingSlash(value: string) {
  return value.replace(/\/+$/, "");
}

function normalizeAudioBaseUrl(value: string) {
  const trimmedValue = trimTrailingSlash(value.trim());
  return /^https?:\/\//i.test(trimmedValue) ? trimmedValue : `https://${trimmedValue}`;
}

function encodeAudioPath(audioPath: string) {
  return audioPath.split("/").map(encodeURIComponent).join("/");
}

export function getAudioBaseUrl() {
  const cdnBaseUrl = process.env.NEXT_PUBLIC_AUDIO_CDN_BASE_URL?.trim();
  return cdnBaseUrl ? normalizeAudioBaseUrl(cdnBaseUrl) : defaultAudioBaseUrl;
}

export function getAudioSrc(characterSlug: string, audioPath: string) {
  return `${getAudioBaseUrl()}/voices/${encodeURIComponent(characterSlug)}/${encodeAudioPath(audioPath)}`;
}