import assert from "node:assert/strict";
import test from "node:test";
import { getNextVoiceId } from "@/lib/playback";

test("loop off does not continue playback", () => {
  assert.equal(
    getNextVoiceId({ currentId: "a", visibleIds: ["a", "b"], categoryIds: ["a"], loopMode: "off" }),
    null,
  );
});

test("single loop repeats current voice", () => {
  assert.equal(
    getNextVoiceId({ currentId: "a", visibleIds: ["a", "b"], categoryIds: ["a"], loopMode: "one" }),
    "a",
  );
});

test("all loop advances and wraps", () => {
  assert.equal(
    getNextVoiceId({ currentId: "b", visibleIds: ["a", "b"], categoryIds: ["b"], loopMode: "all" }),
    "a",
  );
});