// Needs MongoDB running. Uses its own database, so real accounts are not touched.
import assert from "node:assert/strict";
import { after, test } from "node:test";

process.env.MONGODB_URI = "mongodb://127.0.0.1:27017/ormoc_strays_oasis_test";
process.env.PORT = "3999";
const { client, server } = await import("./server.js");
await client.db().collection("volunteers").deleteMany({});

after(async () => {
  await client.db().dropDatabase();
  await client.close();
  server.close();
});

const post = (path, body) =>
  fetch(`http://127.0.0.1:3999/api/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

const juan = {
  firstName: "Juan",
  lastName: "Luna",
  email: "Juan@Example.com",
  contactNumber: "09941292348",
  password: "Ab1!xyz",
};

test("sign up, then log in", async () => {
  assert.equal((await post("login", juan)).status, 401);
  assert.equal((await post("register", juan)).status, 201);
  assert.equal((await post("register", juan)).status, 409);

  const login = await post("login", { ...juan, email: "juan@example.com" });
  assert.deepEqual(await login.json(), { firstName: "Juan" });
  assert.equal((await post("login", { ...juan, password: "wrong" })).status, 401);

  const saved = await client.db().collection("volunteers").findOne();
  assert.ok(!JSON.stringify(saved).includes(juan.password));
});

test("bad input is refused", async () => {
  const other = { ...juan, email: "other@example.com" };
  assert.equal((await post("register", { ...other, lastName: " " })).status, 400);
  assert.equal((await post("register", { ...other, contactNumber: "12ab" })).status, 400);
  assert.equal((await post("register", { ...other, password: "abcdef1!" })).status, 400);
  assert.equal(
    (await post("login", { email: { $ne: "" }, password: "x" })).status,
    400
  );
});
