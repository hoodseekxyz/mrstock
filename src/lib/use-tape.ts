import { useEffect, useState } from "react";
import type { Tape } from "@/lib/xlayer.server";

/** Live OKB and X Layer numbers. Null until the first answer; the last good one stays on a miss. */
export function useTape(): Tape | null {
  const [tape, setTape] = useState<Tape | null>(null);
  useEffect(() => {
    let on = true;
    async function read() {
      try {
        const res = await fetch("/api/tape");
        if (res.ok && on) setTape((await res.json()) as Tape);
      } catch {
        /* keep the last tape */
      }
    }
    void read();
    const again = () => {
      if (!document.hidden) void read();
    };
    const id = setInterval(again, 15_000);
    document.addEventListener("visibilitychange", again);
    return () => {
      on = false;
      clearInterval(id);
      document.removeEventListener("visibilitychange", again);
    };
  }, []);
  return tape;
}
