"use client";

import type { AnchorHTMLAttributes } from "react";
import { trackEvent, type AnalyticsEvent, type AnalyticsEvents } from "@/lib/analytics";

type TrackedLinkProps<E extends AnalyticsEvent> = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "onClick" | "onAuxClick"
> & {
  event: E;
  eventParams: AnalyticsEvents[E];
};

// Minimal client island: an <a> that reports a click. Keep everything else server-rendered.
// Middle-click fires `auxclick`, not `click`. "Open in new tab" from the context menu fires
// neither, so it can't be tracked.
export function TrackedLink<E extends AnalyticsEvent>({ event, eventParams, ...props }: TrackedLinkProps<E>) {
  const track = () => trackEvent(event, eventParams);

  return (
    <a
      {...props}
      onClick={track}
      onAuxClick={(e) => {
        if (e.button === 1) track();
      }}
    />
  );
}
