import fs from "fs";
import path from "path";
import { createClient } from "@supabase/supabase-js";
import Database from "better-sqlite3";
import { randomUUID } from "crypto";

const envPath = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([^#=]+)=(.*)$/);
    if (m) process.env[m[1].trim()] = m[2].trim();
  }
}

const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!);
const dataDir = path.resolve(process.cwd(), "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
const db = new Database(path.join(dataDir, "auth.db"));

async function main() {
  const { data: users, error } = await supabase.from("users").select("*");
  if (error) { console.error(error.message); process.exit(1); }
  if (!users || !users.length) { console.log("No users."); db.close(); return; }

  const insertUser = db.prepare(`INSERT OR IGNORE INTO "user" (id, name, email, emailVerified, image, createdAt, updatedAt, gender, avatar, username, role) VALUES (?,?,?,?,?,?,?,?,?,?,?)`);
  const insertAccount = db.prepare(`INSERT INTO "account" (id, userId, accountId, providerId, password, createdAt, updatedAt) VALUES (?,?,?,?,?,?,?)`);

  let migrated = 0, skipped = 0;
  const now = new Date().toISOString();
  const used = new Set<string>();
  const tx = db.transaction(() => {
    for (const u of users) {
      if (db.prepare('SELECT id FROM "user" WHERE id = ? OR email = ?').get(u.id, u.email)) { skipped++; continue; }
      let base = (u.name || u.email || "user").toLowerCase().replace(/[^a-z0-9]/g, "_").replace(/_+/g, "_").replace(/^_|_$/g, "") || "user";
      let username = base, i = 1;
      while (used.has(username)) username = `${base}_${i++}`;
      used.add(username);
      insertUser.run(u.id, u.name || u.email || "User", u.email, 1, u.avatar || null, now, now, u.gender || null, u.avatar || null, username, "user");
      insertAccount.run(randomUUID(), u.id, u.id, "credential", u.password_hash, now, now);
      migrated++;
    }
  });
  tx();
  console.log(`Migration complete: ${migrated} migrated, ${skipped} skipped.`);
  db.close();
}

main().catch((e) => { console.error(e); process.exit(1); });