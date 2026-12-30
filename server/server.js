import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import express from "express";
import { MongoClient } from "mongodb";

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

// Passwords are saved scrambled (hashed), so nobody can read them in Compass
const hashPassword = (password, salt) =>
  scryptSync(password, salt, 64).toString("hex");

const app = express();
app.use(express.json());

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
  const volunteer = await volunteers.findOne({
    email: email.trim().toLowerCase(),
  });
  if (
    !volunteer ||
    !timingSafeEqual(
      Buffer.from(hashPassword(password, volunteer.salt)),
      Buffer.from(volunteer.passwordHash)
    )
  ) {
    return res.status(401).json({
      error:
        "Wrong email or password. If you haven't registered yet, sign up first.",
    });
  }
  res.json({ firstName: volunteer.firstName });
});

// Only this computer can reach the server; the website reaches it through Vite
export const server = app.listen(PORT, "127.0.0.1", (err) => {
  if (err) throw err;
  console.log(`Server running on http://127.0.0.1:${PORT}`);
});
