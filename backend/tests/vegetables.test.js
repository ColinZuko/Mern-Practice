// The frontend has no test runner of its own, so its ingredient matching is checked here
const test = require("node:test");
const assert = require("node:assert/strict");
const vegetables = import("../../frontend/src/lib/vegetables.js");

test("finds the vegetables in an ingredient list", async () => {
  const { vegetablesIn } = await vegetables;
  assert.deepEqual(vegetablesIn("1 carrot\n1 medium sized onion\n2 Tomatoes\n1-2 celery sticks"), ["tomato", "onion", "carrot", "celery"]);
  assert.deepEqual(vegetablesIn("tomato, garlic, onion, zucchini, carrot, celery").length, 5);
});

test("isn't fooled by spices and flour", async () => {
  const { vegetablesIn } = await vegetables;
  assert.deepEqual(vegetablesIn("salt and black pepper\n1 tsp peppercorns\n2 tbsp corn flour\ncornstarch\npaprika"), []);
  assert.deepEqual(vegetablesIn(undefined), []);
});
