import * as React from "react";

/** Milliseconds until `iso`, never below 0. 0 when there is no date. */
export function msUntil(iso: string | null | undefined, now: number): number {
  if (!iso) return 0;
  const time = new Date(iso).getTime();
  return Number.isFinite(time) ? Math.max(0, time - now) : 0;
}

/** "2h 10m", "35m", "less than a minute". */
export function formatWait(ms: number): string {
  const minutes = Math.ceil(ms / 60_000);
  if (minutes <= 0) return "less than a minute";
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours === 0) return `${rest}m`;
  return rest === 0 ? `${hours}h` : `${hours}h ${rest}m`;
}

const TICK_MS = 30_000;

/** Time rounded down to the tick, so the snapshot stays the same between two ticks. */
function currentTick(): number {
  return Math.floor(Date.now() / TICK_MS) * TICK_MS;
}

/**
 * Current time that updates every 30 seconds, but only while `active` (a cooldown is
 * running), so idle pages do not re-render.
 */
export function useNow(active: boolean): number {
  const subscribe = React.useCallback(
    (onChange: () => void) => {
      if (!active) return () => undefined;
      const timer = window.setInterval(onChange, TICK_MS);
      return () => window.clearInterval(timer);
    },
    [active],
  );
  return React.useSyncExternalStore(subscribe, currentTick, currentTick);
}
