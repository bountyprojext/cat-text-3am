// Progress report on a six-night hallway construction project
// that the human was not consulted about.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const dispatch =
  "3:09am: night 6 of dragging one sock from your laundry basket to the hallway. the pile has a shape now. don't touch it.";

// Gate: one line only, 120 characters maximum.
if (dispatch.includes("\n") || dispatch.length > 120) {
  throw new Error(`dispatch is ${dispatch.length} chars; gate allows 120`);
}

function deliver(target: string): void {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, dispatch + "\n", "utf8");
}

try {
  deliver("/output/entry.txt");
} catch {
  deliver("./entry.txt");
}
