import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const projectDir = path.resolve(scriptDir, "..");
const exportDir = path.join(projectDir, "out");

async function pathExists(candidate) {
  try {
    await stat(candidate);
    return true;
  } catch (error) {
    if (error?.code === "ENOENT") return false;
    throw error;
  }
}

async function findNestedPayloads(directory) {
  const results = [];

  async function walk(current) {
    const entries = await readdir(current, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(current, entry.name);

      if (entry.isDirectory()) {
        await walk(fullPath);
      } else if (
        entry.isFile() &&
        entry.name === "__PAGE__.txt" &&
        path.basename(path.dirname(fullPath)).startsWith("__next.")
      ) {
        results.push(fullPath);
      }
    }
  }

  await walk(directory);
  return results;
}

async function main() {
  if (!(await pathExists(exportDir))) {
    console.log("No static export directory; skipping static-export compatibility aliases.");
    return;
  }

  const payloads = await findNestedPayloads(exportDir);
  const generated = [];
  const skipped = [];
  const conflicts = [];

  for (const original of payloads) {
    const segmentDirectory = path.dirname(original);
    const segmentName = path.basename(segmentDirectory);

    if (!/^__next\.[A-Za-z0-9@_-]+$/.test(segmentName)) {
      continue;
    }

    const alias = path.join(path.dirname(segmentDirectory), `${segmentName}.__PAGE__.txt`);
    const originalBytes = await readFile(original);

    if (await pathExists(alias)) {
      const aliasBytes = await readFile(alias);
      if (Buffer.compare(originalBytes, aliasBytes) === 0) {
        skipped.push(path.relative(projectDir, alias));
      } else {
        conflicts.push(path.relative(projectDir, alias));
      }
      continue;
    }

    await writeFile(alias, originalBytes);
    generated.push(path.relative(projectDir, alias));
  }

  if (conflicts.length > 0) {
    throw new Error(
      `Static export compatibility conflict: existing alias differs from its source payload:\n${conflicts.join("\n")}`
    );
  }

  for (const alias of generated) console.log(`Generated: ${alias}`);
  for (const alias of skipped) console.log(`Skipped identical: ${alias}`);

  console.log(
    `Static export compatibility complete: ${generated.length} generated, ${skipped.length} skipped, ${conflicts.length} conflicts.`
);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
