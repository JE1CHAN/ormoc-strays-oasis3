// Needs MongoDB running. Uses its own database, so real accounts are not touched.
import assert from "node:assert/strict";
import { after, test } from "node:test";

process.env.MONGODB_URI = "mongodb://127.0.0.1:27017/ormoc_strays_oasis_test";
process.env.PORT = "3999";
process.env.ADMIN_PASSWORD = "test-admin-pass";
const { client, server } = await import("./server.js");
await client.db().dropDatabase();
await client.db().collection("volunteers").createIndex({ email: 1 }, { unique: true });

after(async () => {
  await client.db().dropDatabase();
  await client.close();
  server.close();
});

const send = (method, path, body, cookie = "") =>
  fetch(`http://127.0.0.1:3999/api/${path}`, {
    method,
    headers: { "Content-Type": "application/json", cookie },
    body: JSON.stringify(body),
  });
const post = (path, body) => send("POST", path, body);
const logIn = async (email, password) =>
  (await post("login", { email, password })).headers
    .get("set-cookie")
    .split(";")[0];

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
  assert.deepEqual(await login.json(), { role: "volunteer", firstName: "Juan" });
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

test("login is remembered until logout", async () => {
  const cookie = await logIn(juan.email, juan.password);
  const me = async () => (await send("GET", "me", undefined, cookie)).json();
  assert.deepEqual(await me(), { role: "volunteer", firstName: "Juan" });
  await send("POST", "logout", {}, cookie);
  assert.deepEqual(await me(), {});
});

test("only the admin can change events and see volunteers", async () => {
  const event = {
    title: "Feeding",
    activityType: "Care",
    location: "Ormoc",
    date: "2030-01-05",
    startTime: "08:00",
    endTime: "11:00",
    capacity: 10,
    status: "published",
  };
  assert.equal((await post("login", { email: "admin", password: "admin123" })).status, 401);
  const volunteer = await logIn(juan.email, juan.password);
  for (const [cookie, status] of [["", 401], [volunteer, 403]]) {
    assert.equal((await send("GET", "volunteers", undefined, cookie)).status, status);
    assert.equal((await send("POST", "events", event, cookie)).status, status);
    assert.equal((await send("PUT", "events/x", event, cookie)).status, status);
    assert.equal((await send("DELETE", "events/x", undefined, cookie)).status, status);
  }
  assert.equal((await send("GET", "events")).status, 401);

  const admin = await logIn("admin", "test-admin-pass");
  const list = async () => (await send("GET", "events", undefined, volunteer)).json();
  assert.equal((await send("POST", "events", event, admin)).status, 201);
  const bad = { ...event, endTime: "07:00" };
  assert.equal((await send("POST", "events", bad, admin)).status, 400);
  const [saved] = await list();
  assert.deepEqual(saved, { id: saved.id, ...event, spotsTaken: 0 });

  await client.db().collection("events").updateOne({}, { $set: { spotsTaken: 4 } });
  const path = `events/${saved.id}`;
  assert.equal((await send("PUT", path, { ...event, title: "New" }, admin)).status, 200);
  assert.deepEqual(await list(), [{ ...saved, title: "New", spotsTaken: 4 }]);
  assert.equal((await send("PUT", "events/x", event, admin)).status, 404);
  assert.equal((await send("DELETE", path, undefined, admin)).status, 200);
  assert.deepEqual(await list(), []);

  const people = await (await send("GET", "volunteers", undefined, admin)).json();
  assert.deepEqual(
    Object.keys(people[0]).sort(),
    ["_id", "contactNumber", "email", "firstName", "lastName"]
  );
});
