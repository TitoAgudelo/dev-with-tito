import assert from "node:assert/strict";
import test from "node:test";

import { createSessionToken, isValidSessionToken, passwordMatches } from "../lib/admin-auth";

process.env.ADMIN_SESSION_SECRET = "x".repeat(40);
process.env.ADMIN_PASSWORD = "una-clave-larga-123";


test("session tokens verify, expire and resist tampering", () => {
  const now = Date.now();
  const { token } = createSessionToken(now);
  assert.equal(isValidSessionToken(token, now), true);
  assert.equal(isValidSessionToken(token, now + 15 * 24 * 60 * 60 * 1000), false);
  const [payload, signature] = token.split(".");
  assert.equal(isValidSessionToken(`${Number(payload) + 1000}.${signature}`, now), false);
  assert.equal(isValidSessionToken(undefined, now), false);
});

test("password check", () => {
  assert.equal(passwordMatches("una-clave-larga-123"), true);
  assert.equal(passwordMatches("otra"), false);
});
