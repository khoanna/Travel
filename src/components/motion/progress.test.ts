import assert from "node:assert";
import { scrollFraction } from "./ProgressRail.tsx";

assert.strictEqual(scrollFraction(0, 1000, 500), 0, "top → 0");
assert.strictEqual(scrollFraction(500, 1000, 500), 1, "bottom → 1");
assert.strictEqual(scrollFraction(250, 1000, 500), 0.5, "middle → 0.5");
assert.strictEqual(scrollFraction(0, 500, 500), 0, "no scrollable height → 0 (no divide-by-zero)");
console.log("ok: scrollFraction");
