import Database from "better-sqlite3";
const db = new Database("data/auth.db");
console.log(JSON.stringify(db.prepare('SELECT username, email FROM "user" LIMIT 5').all()));
db.close();