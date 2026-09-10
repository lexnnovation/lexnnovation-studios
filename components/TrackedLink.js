"use client";
import { track } from "@/lib/analytics";

// A plain anchor rather than next/link on purpose: these links carry UTM
// parameters, and a full navigation guarantees GA reads them on the destination
// page. Client-side routing would change the URL without a fresh page_view.
export default function TrackedLink({
  href,
  event,
  eventParams,
  dispatchEventName,
  className = "",
  children,
  ...rest
}) {
  function handleClick() {
    if (event) track(event, eventParams);
    if (dispatchEventName) window.dispatchEvent(new Event(dispatchEventName));
  }

  return (
    <a href={href} className={className} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
