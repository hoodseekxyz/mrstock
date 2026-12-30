import { createFileRoute } from "@tanstack/react-router";
import { COIN } from "@/data/game";
import { readTape } from "@/lib/xlayer.server";

export const Route = createFileRoute("/api/tape")({
  server: {
    handlers: {
      GET: async () => {
        const tape = await readTape(COIN);
        const whole = tape.okb && tape.block;
        return Response.json(tape, {
          headers: {
            "cache-control": whole
              ? "public, max-age=5, s-maxage=12, stale-while-revalidate=60"
              : "no-store",
          },
        });
      },
    },
  },
});
