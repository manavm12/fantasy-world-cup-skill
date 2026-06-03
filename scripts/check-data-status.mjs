import { stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const playersPath = path.join(repoRoot, "data", "players.json");

function hoursBetween(now, then) {
  return Number(((now - then) / (1000 * 60 * 60)).toFixed(2));
}

async function main() {
  try {
    const details = await stat(playersPath);
    const modifiedAt = details.mtime;
    const ageHours = hoursBetween(Date.now(), modifiedAt.getTime());
    console.log(
      JSON.stringify(
        {
          exists: true,
          path: "data/players.json",
          modifiedAt: modifiedAt.toISOString(),
          ageHours
        },
        null,
        2
      )
    );
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "ENOENT") {
      console.log(
        JSON.stringify(
          {
            exists: false,
            path: "data/players.json",
            reason: "missing"
          },
          null,
          2
        )
      );
      return;
    }

    throw error;
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
