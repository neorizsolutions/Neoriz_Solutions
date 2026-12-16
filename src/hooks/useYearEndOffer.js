import { useEffect, useState } from "react";

// Offer includes all of 31 December in India, and expires at midnight IST.
export const OFFER_END = Date.parse("2027-01-01T00:00:00+05:30");

export default function useYearEndOffer() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const seconds = Math.max(0, Math.floor((OFFER_END - now) / 1000));
  return {
    active: now < OFFER_END,
    countdown: [
      ["Days", Math.floor(seconds / 86400)],
      ["Hours", Math.floor((seconds % 86400) / 3600)],
      ["Minutes", Math.floor((seconds % 3600) / 60)],
      ["Seconds", seconds % 60],
    ],
  };
}
