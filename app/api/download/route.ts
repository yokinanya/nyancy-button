import { NextRequest } from "next/server";
import { getAudioBaseUrl } from "@/lib/audio-url";

function getAllowedVoicesPrefix() {
  const baseUrl = new URL(getAudioBaseUrl());
  const basePath = baseUrl.pathname.replace(/\/+$/, "");
  return `${basePath}/voices/`.replace(/^\/\//, "/");
}

function isAllowedAudioUrl(value: string) {
  try {
    const audioUrl = new URL(value);
    const baseUrl = new URL(getAudioBaseUrl());
    return audioUrl.origin === baseUrl.origin && audioUrl.pathname.startsWith(getAllowedVoicesPrefix());
  } catch {
    return false;
  }
}

function sanitizeFileName(value: string | null) {
  return (value ?? "audio.mp3")
    .replace(/[\u0000-\u001f\u007f"\\/:*?<>|]+/g, " ")
    .replace(/\s+/g, " ")
    .trim() || "audio.mp3";
}

function encodeContentDispositionFileName(fileName: string) {
  const asciiFileName = fileName
    .replace(/[^\x20-\x7e]+/g, "")
    .replace(/"/g, "'")
    .trim();
  const fallbackFileName = asciiFileName.replace(/^\.+(?=\w+$)/, "audio.") || "audio.mp3";
  return `attachment; filename="${fallbackFileName}"; filename*=UTF-8''${encodeURIComponent(fileName)}`;
}

export async function GET(request: NextRequest) {
  const audioSrc = request.nextUrl.searchParams.get("src");
  if (!audioSrc || !isAllowedAudioUrl(audioSrc)) {
    return new Response("Invalid audio URL", { status: 400 });
  }

  const audioResponse = await fetch(audioSrc, { cache: "no-store" });
  if (!audioResponse.ok || !audioResponse.body) {
    return new Response("Audio not found", { status: audioResponse.status || 502 });
  }

  const fileName = sanitizeFileName(request.nextUrl.searchParams.get("filename"));
  const headers = new Headers({
    "Content-Disposition": encodeContentDispositionFileName(fileName),
    "Content-Type": audioResponse.headers.get("content-type") ?? "application/octet-stream",
    "Cache-Control": "no-store",
  });
  const contentLength = audioResponse.headers.get("content-length");
  if (contentLength) {
    headers.set("Content-Length", contentLength);
  }

  return new Response(audioResponse.body, { headers });
}