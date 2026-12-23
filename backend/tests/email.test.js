const { afterEach, test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

process.env.SECRETKEY ||= "test-secret";
process.env.RESEND_API_KEY = "test"; // nothing is sent: fetch is replaced below
const email = require("../email");

const realFetch = global.fetch;
afterEach(() => {
  global.fetch = realFetch;
});

async function capture(send) {
  let body;
  global.fetch = async (url, options) => {
    body = JSON.parse(options.body);
    return { ok: true };
  };
  assert.equal(await send(), true);
  return body;
}

function checkPictures(html) {
  const files = [...html.matchAll(/\/email\/([\w-]+\.png)"/g)].map((m) => m[1]);
  assert.ok(files.length >= 2);
  for (const file of files) {
    assert.ok(fs.existsSync(path.join(__dirname, "../../frontend/public/email", file)), `${file} is missing`);
  }
}

for (const [name, send, page] of [
  ["confirmation", email.sendVerificationEmail, "verify-email"],
  ["password reset", email.sendPasswordResetEmail, "reset-password"],
]) {
  test(`the ${name} email has a working link and escapes the name`, async () => {
    const body = await capture(() => send({ to: "a@test.invalid", name: "<b>Bo</b>", token: "abc123" }));
    // Button, visible link and its address
    assert.equal(body.html.split(`/${page}?token=abc123`).length - 1, 3);
    assert.ok(body.text.includes(`/${page}?token=abc123`));
    assert.ok(body.html.includes("Hi &lt;b&gt;Bo&lt;/b&gt;,") && !body.html.includes("<b>Bo"));
    assert.ok(!body.html.includes("undefined"));
    checkPictures(body.html);
  });
}

test("the new-recipe email links to the recipe and to unsubscribing", () => {
  const post = { _id: "p1", title: "Mac & <i>cheese</i>", description: "Creamy", authorName: "Bo", imageId: "x.webp" };
  const { html, headers } = email.newRecipeEmail(post, { id: "u1", email: "a@test.invalid" });
  assert.equal(html.split("/recipe/p1").length - 1, 2);
  assert.ok(html.includes("Mac &amp; &lt;i&gt;cheese&lt;/i&gt;") && !html.includes("<i>cheese"));
  assert.ok(html.includes(`/unsubscribe?u=u1&t=${email.unsubscribeToken("u1")}`));
  assert.ok(headers["List-Unsubscribe"].includes("/users/unsubscribe?u=u1"));
  assert.ok(!html.includes("undefined"));
  checkPictures(html);
});
