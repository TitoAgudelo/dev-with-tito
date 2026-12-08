import { readFile, writeFile } from "node:fs/promises";

import { applyBlock, syncedBlocks } from "../lib/sync-data";

async function main(): Promise<void> {
  for (const block of syncedBlocks()) {
    const text = await readFile(block.file, "utf8");
    await writeFile(block.file, applyBlock(text, block));
    process.stdout.write(`synced ${block.id} in ${block.file}\n`);
  }
}

main().catch((error: unknown) => {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exitCode = 1;
});
