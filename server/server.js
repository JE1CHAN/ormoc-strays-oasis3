import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import express from "express";
import { MongoClient, ObjectId } from "mongodb";

// Reads the settings in server/.env, if that file exists
try {
  process.loadEnvFile(new URL(".env", import.meta.url));
} catch (err) {
  if (err.code !== "ENOENT") throw err;
}

const { ADMIN_PASSWORD } = process.env;
if (!ADMIN_PASSWORD) {
  console.error(
    "No admin password yet. Copy .env.example to .env and set ADMIN_PASSWORD."
  );
  process.exit(1);
}

const PORT = process.env.PORT || 3001;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/ormoc_strays_oasis";

// More than 6 characters, with a small letter, a capital letter, a number and a symbol
const STRONG_PASSWORD =
  /^(?=.*\p{Ll})(?=.*\p{Lu})(?=.*\d)(?=.*[\p{P}\p{S}]).{7,}$/u;

export const client = new MongoClient(MONGODB_URI, {
  serverSelectionTimeoutMS: 5000,
});
try {
  await client.connect();
} catch (err) {
  console.error("Can't connect to MongoDB. Is it running?", err.message);
  process.exit(1);
}
const volunteers = client.db().collection("volunteers");
// The database itself refuses two accounts with the same email
await volunteers.createIndex({ email: 1 }, { unique: true });
const events = client.db().collection("events");
// Who is logged in. MongoDB deletes each session once its expiresAt has passed
const sessions = client.db().collection("sessions");
await sessions.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
const SESSION_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

// Passwords are saved scrambled (hashed), so nobody can read them in Compass
const hashPassword = (password, salt) =>
  scryptSync(password, salt, 64).toString("hex");

const adminSalt = randomBytes(16).toString("hex");
const admin = {
  firstName: "Admin",
  salt: adminSalt,
  passwordHash: hashPassword(ADMIN_PASSWORD, adminSalt),
};

const app = express();
app.use(express.json());

const readToken = (req) =>
  req.headers.cookie?.match(/(?:^|; )session=([a-f0-9]{64})/)?.[1];

// The browser can send the cookie, but the page's code can't read it
// shortcut: the cookie also works without https, add "secure: true" when the site goes online
const COOKIE = { httpOnly: true, sameSite: "lax" };

const findSession = (req) =>
  sessions.findOne({ _id: readToken(req) ?? "", expiresAt: { $gt: new Date() } });

// Put before a route to let in only these roles
const allow = (...roles) => async (req, res, next) => {
  const session = await findSession(req);
  if (!session) return res.status(401).json({ error: "Please log in again." });
  if (!roles.includes(session.role)) {
    return res.status(403).json({ error: "You are not allowed to do this." });
  }
  next();
};

app.post("/api/register", async (req, res) => {
  const fields = ["firstName", "lastName", "email", "contactNumber", "password"];
  const values = fields.map((name) => req.body?.[name]);
  if (values.some((value) => typeof value !== "string" || !value.trim())) {
    return res.status(400).json({ error: "Fill up all fields!" });
  }
  const password = values.pop();
  const [firstName, lastName, email, contactNumber] = values.map((v) => v.trim());

  if (
    /[a-zA-Z]/.test(contactNumber) ||
    contactNumber.replace(/\D/g, "").length < 7
  ) {
    return res.status(400).json({
      error: "Enter a valid contact number (at least 7 digits, no letters).",
    });
  }
  if (!STRONG_PASSWORD.test(password)) {
    return res.status(400).json({ error: "Password is too weak." });
  }

  const salt = randomBytes(16).toString("hex");
  try {
    await volunteers.insertOne({
      firstName,
      lastName,
      email: email.toLowerCase(),
      contactNumber,
      salt,
      passwordHash: hashPassword(password, salt),
      createdAt: new Date(),
    });
  } catch (err) {
    // 11000 is MongoDB's code for a duplicate, here the email
    if (err.code !== 11000) throw err;
    return res.status(409).json({
      error: "This email is already registered. Log in instead.",
    });
  }
  res.status(201).json({ firstName });
});

app.post("/api/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  // Only text is allowed, so nobody can send a MongoDB query instead of an email
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ error: "Fill up all fields!" });
  }
  const normalizedId = email.trim().toLowerCase();
  // Only the exact username "admin" is the admin account. Don't use includes("admin"):
  // it blocks volunteers whose email contains "admin", like badmin@example.com.
  const role = normalizedId === "admin" ? "admin" : "volunteer";
  const account =
    role === "admin" ? admin : await volunteers.findOne({ email: normalizedId });
  // shortcut: no limit on wrong tries, add one before the site goes online
  if (
    !account ||
    !timingSafeEqual(
      Buffer.from(hashPassword(password, account.salt)),
      Buffer.from(account.passwordHash)
    )
  ) {
    return res.status(401).json({
      error:
        "Wrong email or password. If you haven't registered yet, sign up first.",
    });
  }

  const { firstName } = account;
  const token = randomBytes(32).toString("hex");
  const expiresAt = new Date(Date.now() + SESSION_MS);
  await sessions.insertOne({ _id: token, role, firstName, expiresAt });
  res.cookie("session", token, { ...COOKIE, maxAge: SESSION_MS });
  res.json({ role, firstName });
});

// Who is logged in? The website asks this after every refresh
app.get("/api/me", async (req, res) => {
  const session = await findSession(req);
  res.json(session ? { role: session.role, firstName: session.firstName } : {});
});

app.post("/api/logout", async (req, res) => {
  await sessions.deleteOne({ _id: readToken(req) ?? "" });
  res.clearCookie("session", COOKIE);
  res.json({});
});

app.get("/api/volunteers", allow("admin"), async (req, res) => {
  // Lists only what the admin page shows, so password data never leaves the server
  const list = await volunteers
    .find()
    .project({ firstName: 1, lastName: 1, email: 1, contactNumber: 1 })
    .sort({ _id: -1 })
    .toArray();
  res.json(list);
});

app.get("/api/events", allow("admin", "volunteer"), async (req, res) => {
  const list = await events.find().sort({ date: 1, startTime: 1 }).toArray();
  res.json(list.map(({ _id, ...event }) => ({ id: _id, ...event })));
});

// Checks the event form. Returns the event to save, or null if something is wrong
function readEvent(body) {
  const event = {};
  for (const name of ["title", "activityType", "location", "date", "startTime", "endTime", "status"]) {
    const value = body?.[name];
    if (typeof value !== "string" || !value.trim()) return null;
    event[name] = value.trim();
  }
  event.capacity = body.capacity;
  const valid =
    !Number.isNaN(Date.parse(event.date)) &&
    /^\d{4}-\d{2}-\d{2}$/.test(event.date) &&
    [event.startTime, event.endTime].every((t) => /^([01]\d|2[0-3]):[0-5]\d$/.test(t)) &&
    event.endTime > event.startTime &&
    Number.isInteger(event.capacity) &&
    event.capacity > 0;
  return valid ? event : null;
}
const BAD_EVENT = { error: "Check the event details and try again." };
const NO_EVENT = { error: "This event no longer exists." };

app.post("/api/events", allow("admin"), async (req, res) => {
  const event = readEvent(req.body);
  if (!event) return res.status(400).json(BAD_EVENT);
  await events.insertOne({ ...event, spotsTaken: 0 });
  res.status(201).json({});
});

app.put("/api/events/:id", allow("admin"), async (req, res) => {
  const event = readEvent(req.body);
  if (!event) return res.status(400).json(BAD_EVENT);
  if (!ObjectId.isValid(req.params.id)) return res.status(404).json(NO_EVENT);
  // spotsTaken is not in the form, so the saved number stays the same
  const { matchedCount } = await events.updateOne(
    { _id: new ObjectId(req.params.id) },
    { $set: event }
  );
  if (!matchedCount) return res.status(404).json(NO_EVENT);
  res.json({});
});

app.delete("/api/events/:id", allow("admin"), async (req, res) => {
  if (!ObjectId.isValid(req.params.id)) return res.status(404).json(NO_EVENT);
  await events.deleteOne({ _id: new ObjectId(req.params.id) });
  res.json({});
});

// Only this computer can reach the server; the website reaches it through Vite
export const server = app.listen(PORT, "127.0.0.1", (err) => {
  if (err) throw err;
  console.log(`Server running on http://127.0.0.1:${PORT}`);
});
