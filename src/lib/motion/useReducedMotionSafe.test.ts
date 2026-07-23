import assert from "node:assert";
import { prefersReducedMotion } from "./useReducedMotionSafe.ts";

assert.strictEqual(prefersReducedMotion(), false, "should be false when window is undefined");
console.log("ok: prefersReducedMotion SSR-safe");
