// Visitor notebook. Uses MongoDB when MONGODB_URI is set; otherwise answers
// { offline: true } so the client quietly falls back to localStorage.
import { MongoClient } from "mongodb";

let clientPromise = null;
function db() {
  if (!process.env.MONGODB_URI) return null;
  if (!clientPromise) clientPromise = new MongoClient(process.env.MONGODB_URI).connect();
  return clientPromise.then((c) => c.db("portfolio").collection("guestbook"));
}

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

export async function GET() {
  const col = db();
  if (!col) return json({ offline: true });
  try {
    const notes = await (await col).find({}, { projection: { _id: 0 } }).sort({ at: -1 }).limit(30).toArray();
    return json({ notes });
  } catch {
    return json({ offline: true });
  }
}

export async function POST(req) {
  const col = db();
  if (!col) return json({ error: "guestbook offline" }, 503);
  try {
    const b = await req.json();
    const text = String(b.text || "").trim().slice(0, 180);
    const name = String(b.name || "a visitor").trim().slice(0, 40);
    if (!text) return json({ error: "empty" }, 400);
    await (await col).insertOne({ text, name, at: Date.now() });
    return json({ ok: true });
  } catch {
    return json({ error: "db error" }, 503);
  }
}
