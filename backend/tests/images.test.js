const { test } = require("node:test");
const assert = require("node:assert/strict");
const { call } = require("./helpers");

test("only the widths the site uses can be requested", async () => {
  for (const w of ["123", "5000", "abc", "-640"]) {
    assert.equal((await call("GET", `/images/photo.webp/raw?w=${w}`)).status, 400, `w=${w}`);
  }
});
