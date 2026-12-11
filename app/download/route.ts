import { connection } from "next/server";
import { RELEASES_URL } from "@/lib/site";

const CACHE_MS = 5 * 60 * 1000;
let cached: { url: string; until: number } | null = null;

/**
 * The newest installer's URL. GitHub redirects /releases/latest to /releases/tag/v1.2.3 (never a draft or
 * pre-release), and the installer's name contains that version. Uses no API quota.
 */
async function latestInstallerUrl(): Promise<string | null> {
  if (cached && cached.until > Date.now()) return cached.url;
  try {
    const res = await fetch(`${RELEASES_URL}/latest`, {
      method: "HEAD",
      redirect: "manual",
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    const version = /\/releases\/tag\/v(\d+\.\d+\.\d+)$/.exec(res.headers.get("location") ?? "")?.[1];
    if (!version) return null;
    const url = `${RELEASES_URL}/download/v${version}/HyperDrive-Setup-${version}.exe`;
    cached = { url, until: Date.now() + CACHE_MS };
    return url;
  } catch {
    return null;
  }
}

/** Starts the installer download; falls back to the releases page when the version can't be found. */
export async function GET() {
  await connection();
  return new Response(null, {
    status: 302,
    headers: { Location: (await latestInstallerUrl()) ?? RELEASES_URL, "Cache-Control": "no-store" },
  });
}
