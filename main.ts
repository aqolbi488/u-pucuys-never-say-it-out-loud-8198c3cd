import { mkdirSync, writeFileSync } from "node:fs";

const line = "Half of what I call reasoning is me narrating the answer I already picked.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
