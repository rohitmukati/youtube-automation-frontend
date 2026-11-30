import { env } from "@/config/env";
import { getValidAccessToken, refreshAccessToken } from "@/lib/auth/session";
import { SseParser } from "@/lib/sse";
import type { UploadJobDetail } from "@/types/api";

/**
 * Live status of one upload through Server-Sent Events (`GET /yt-channels/uploads/{id}/events`).
 *
 * The server sends the whole job detail (`snapshot`) every time something changed, so the UI
 * shows per-channel progress, the channel that is uploading and the ones waiting in the queue
 * without asking again and again. If the stream cannot be opened or drops, `isLive` turns false
 * and the normal polling in `useUpload` takes over, so nothing depends on the stream.
 */

const live = new Set<string>();

/** True while a stream for this upload delivers data (polling is then switched off). */
export function isLive(jobId: string): boolean {
  return live.has(jobId);
}

export interface LiveHandlers {
  onSnapshot: (job: UploadJobDetail) => void;
  /** The server says the job is completely finished. */
  onDone: () => void;
  /** Called when the stream starts or stops delivering data. */
  onConnectionChange?: (connected: boolean) => void;
}

const MIN_BACKOFF_MS = 1_000;
const MAX_BACKOFF_MS = 15_000;
const MAX_FAILURES = 8;

/** Why the loop ended. `stop` means: do not reconnect. */
class StopStream extends Error {}

function sleep(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        resolve();
      },
      { once: true },
    );
  });
}

async function openOnce(
  jobId: string,
  signal: AbortSignal,
  handlers: LiveHandlers,
  refreshed: boolean,
): Promise<"reconnect" | "done"> {
  const token = await getValidAccessToken();
  const headers: Record<string, string> = { Accept: "text/event-stream" };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (env.skipNgrokWarning) headers["ngrok-skip-browser-warning"] = "true";

  const response = await fetch(`${env.apiUrl}/yt-channels/uploads/${jobId}/events`, {
    headers,
    signal,
    cache: "no-store",
  });

  if (response.status === 401 && !refreshed) {
    await refreshAccessToken();
    return openOnce(jobId, signal, handlers, true);
  }
  // Not allowed / not found: the stream will never work, let polling handle (and show) it.
  if (response.status === 401 || response.status === 403 || response.status === 404) {
    throw new StopStream();
  }
  if (!response.ok || !response.body) throw new Error(`Live status unavailable (${response.status})`);

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  const parser = new SseParser();
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) return "reconnect";
      for (const message of parser.push(decoder.decode(value, { stream: true }))) {
        if (message.event === "snapshot") {
          // Mark the stream live first: polling must already be off when the cache updates.
          if (!live.has(jobId)) {
            live.add(jobId);
            handlers.onConnectionChange?.(true);
          }
          handlers.onSnapshot(JSON.parse(message.data) as UploadJobDetail);
        } else if (message.event === "done") {
          return "done";
        } else if (message.event === "error") {
          throw new StopStream();
        } else if (message.event === "reconnect") {
          return "reconnect";
        }
      }
    }
  } finally {
    void reader.cancel().catch(() => undefined);
  }
}

/**
 * Keeps one stream open until `signal` aborts, the job is done, or the stream cannot work.
 * Reconnects by itself with a growing pause. Never throws.
 */
export async function followUpload(
  jobId: string,
  signal: AbortSignal,
  handlers: LiveHandlers,
): Promise<void> {
  let backoff = MIN_BACKOFF_MS;
  let failures = 0;
  try {
    while (!signal.aborted) {
      try {
        const outcome = await openOnce(jobId, signal, handlers, false);
        if (outcome === "done") {
          handlers.onDone();
          return;
        }
        failures = 0;
        backoff = MIN_BACKOFF_MS;
      } catch (error) {
        if (signal.aborted || error instanceof StopStream) return;
        failures += 1;
        if (failures >= MAX_FAILURES) return; // give up: polling keeps the page updated
      }
      if (live.delete(jobId)) handlers.onConnectionChange?.(false);
      await sleep(backoff, signal);
      backoff = Math.min(backoff * 2, MAX_BACKOFF_MS);
    }
  } finally {
    if (live.delete(jobId)) handlers.onConnectionChange?.(false);
  }
}
