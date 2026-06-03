import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const dataDir = path.join(repoRoot, "data");

const endpoints = {
  players: "https://play.fifa.com/json/fantasy/players.json",
  squads: "https://play.fifa.com/json/fantasy/squads.json",
  rounds: "https://play.fifa.com/json/fantasy/rounds.json"
};

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: {
      "user-agent": "fantasy-world-cup-skill/0.1"
    },
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
  }

  return response.json();
}

async function writeJson(filename, payload) {
  const outputPath = path.join(dataDir, filename);
  await writeFile(outputPath, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
}

async function main() {
  await mkdir(dataDir, { recursive: true });

  const [players, squads, rounds] = await Promise.all([
    fetchJson(endpoints.players),
    fetchJson(endpoints.squads),
    fetchJson(endpoints.rounds)
  ]);

  await Promise.all([
    writeJson("players.json", players),
    writeJson("squads.json", squads),
    writeJson("rounds.json", rounds)
  ]);

  const syncedAt = new Date().toISOString();
  console.log(
    JSON.stringify(
      {
        syncedAt,
        counts: {
          players: players.length,
          squads: squads.length,
          rounds: rounds.length
        },
        files: [
          "data/players.json",
          "data/squads.json",
          "data/rounds.json"
        ]
      },
      null,
      2
    )
  );
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
