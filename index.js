import { db } from "./db.js";
import express from "express";
import "dotenv/config";

const app = express();
app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.listen(3000, () => console.log("running on 3000"));

app.get("/db-test", async (req, res) => {
  const r = await db.query("SELECT NOW()");
  res.json(r.rows[0]);
});