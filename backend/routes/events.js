const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all events
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM events ORDER BY event_time DESC");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create event
router.post("/", async (req, res) => {
  const { name, venue, event_time } = req.body;

  try {
    await db.query(
      "INSERT INTO events (name, venue, event_time) VALUES (?, ?, ?)",
      [name, venue, event_time]
    );
    res.json({ message: "Event created" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
