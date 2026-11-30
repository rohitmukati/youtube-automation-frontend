"use client";

import * as React from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
} from "@/components/ui/dialog";
import { formatRelative } from "@/lib/format";

/** "Later" hides the reminder for this long. */
export const SYNC_REMINDER_SNOOZE_MS = 4 * 60 * 60_000;

export interface StaleChannel {
  id: string;
  title: string;
  lastSyncedAt: string | null;
}

function isSnoozed(key: string): boolean {
  try {
    const value = Number(window.localStorage.getItem(key));
    return Number.isFinite(value) && value > Date.now();
  } catch {
    return false;
  }
}

const subscribeNever = () => () => undefined;

function writeSnooze(key: string, until: number) {
  try {
    window.localStorage.setItem(key, String(until));
  } catch {
    /* storage can be blocked; the reminder then simply shows again next visit */
  }
}

/**
 * Reminder shown when channels have not been synced for 12 hours (or never). Data is only
 * synced by hand, so this is how a user who forgot gets nudged. "Later" snoozes it for 4 hours.
 */
export function SyncReminderDialog({
  channels,
  onSync,
  syncing,
  storageKey,
}: {
  channels: StaleChannel[];
  onSync: () => Promise<unknown> | void;
  syncing: boolean;
  storageKey: string;
}) {
  // Closed for this visit once the user picked "Later" or "Sync now".
  const [dismissed, setDismissed] = React.useState(false);
  // Snooze from an earlier visit (server render: not snoozed, the dialog is closed then anyway).
  const snoozed = React.useSyncExternalStore(
    subscribeNever,
    () => isSnoozed(storageKey),
    () => false,
  );
  const open = channels.length > 0 && !snoozed && !dismissed;

  function later() {
    writeSnooze(storageKey, Date.now() + SYNC_REMINDER_SNOOZE_MS);
    setDismissed(true);
  }

  async function syncNow() {
    try {
      await onSync();
    } finally {
      setDismissed(true);
    }
  }

  const single = channels.length === 1 ? channels[0] : null;
  const visible = channels.slice(0, 5);

  return (
    <Dialog open={open} onOpenChange={(next) => (next ? undefined : later())}>
      <DialogContent size="sm">
        <DialogHeader
          title="Your analytics are out of date"
          description={
            single
              ? "This channel has not been synced in the last 12 hours."
              : `${channels.length} channels have not been synced in the last 12 hours.`
          }
        />
        <DialogBody>
          <ul className="flex flex-col gap-2 text-sm">
            {visible.map((channel) => (
              <li key={channel.id} className="flex items-center justify-between gap-3">
                <span className="text-foreground truncate font-medium">{channel.title}</span>
                <span className="text-muted-foreground shrink-0">
                  {channel.lastSyncedAt
                    ? `Synced ${formatRelative(channel.lastSyncedAt)}`
                    : "Never synced"}
                </span>
              </li>
            ))}
            {channels.length > visible.length ? (
              <li className="text-muted-foreground">and {channels.length - visible.length} more</li>
            ) : null}
          </ul>
          <p className="text-muted-foreground mt-4 text-sm">
            Sync to see your latest numbers. A channel can be synced once every 3 hours.
          </p>
        </DialogBody>
        <DialogFooter>
          <Button variant="outline" onClick={later} disabled={syncing}>
            Later
          </Button>
          <Button loading={syncing} onClick={() => void syncNow()}>
            <RefreshCw className="size-4" />
            Sync now
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
