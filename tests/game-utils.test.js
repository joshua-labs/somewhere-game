const test = require("node:test");
const assert = require("node:assert/strict");
const { shuffle, distanceKm, locationScore } = require("../game-utils.js");

test("shuffle does not mutate the input", () => {
  const input = ["a", "b", "c"];
  const result = shuffle(input, () => 0.5);
  assert.deepEqual(input, ["a", "b", "c"]);
  assert.equal(result.length, input.length);
});

test("distanceKm is zero for the same coordinates", () => {
  assert.equal(distanceKm({ lat: 35, lng: 139 }, { lat: 35, lng: 139 }), 0);
});

test("distanceKm calculates a known short route approximately", () => {
  const distance = distanceKm(
    { lat: 51.5074, lng: -0.1278 },
    { lat: 48.8566, lng: 2.3522 },
  );
  assert.ok(distance > 340 && distance < 350);
});

test("locationScore awards 5000 for an exact guess", () => {
  assert.equal(locationScore(0), 5000);
});

test("locationScore decreases as distance increases", () => {
  assert.ok(locationScore(500) > locationScore(2000));
  assert.ok(locationScore(2000) > locationScore(10000));
});
