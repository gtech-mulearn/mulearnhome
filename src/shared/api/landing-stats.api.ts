import { unstable_cache } from "next/cache";
import WebSocket from "ws";
import type { Counts } from "../types/stats.types";
import { endpoints } from "./endpoints";

const REVALIDATE_SECONDS = 3600;
const TIMEOUT_MS = 5000;

function readLandingStats(): Promise<Counts> {
  return new Promise((resolve, reject) => {
    const socket = new WebSocket(endpoints.landingStats, { handshakeTimeout: TIMEOUT_MS });
    const timeout = setTimeout(() => finish(new Error("Landing stats timed out")), TIMEOUT_MS);

    function finish(result: Counts | Error) {
      clearTimeout(timeout);
      if (result instanceof Error) reject(result);
      else resolve(result);
      socket.terminate();
    }

    socket.on("message", (data) => {
      try {
        const counts = JSON.parse(data.toString()) as Counts;
        finish(counts.members > 0 ? counts : new Error("Landing stats were empty"));
      } catch (error) {
        finish(error as Error);
      }
    });
    socket.on("error", finish);
    socket.on("close", () => finish(new Error("Landing stats closed early")));
  });
}

const getCachedLandingStats = unstable_cache(
  async () => ({ counts: await readLandingStats(), asOf: new Date().toISOString() }),
  ["landing-stats-with-date"],
  { revalidate: REVALIDATE_SECONDS },
);

export async function fetchLandingStats(): Promise<{ counts: Counts; asOf: string } | null> {
  try {
    return await getCachedLandingStats();
  } catch (error) {
    console.error("Error fetching landing stats:", error);
    return null;
  }
}
