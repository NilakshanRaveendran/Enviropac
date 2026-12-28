"use client";

import { useSyncExternalStore } from "react";
import { LAST_REQUEST_KEY } from "@/lib/submit";
import styles from "./sent.module.css";

const subscribe = () => () => {};

/** Repeats the submitted request back. Shows nothing if the page is opened directly. */
export function Summary() {
  const saved = useSyncExternalStore(
    subscribe,
    () => sessionStorage.getItem(LAST_REQUEST_KEY),
    () => null,
  );
  if (!saved) return null;
  const { range, packing, size } = JSON.parse(saved) as Record<string, string>;
  return (
    <dl className={`only-desktop ${styles.summary}`}>
      {[
        ["Range", range],
        ["Packing", packing],
        ["Size", size],
      ].map(([term, value]) => (
        <div key={term}>
          <dt className="muted">{term}</dt>
          <dd className="label">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
