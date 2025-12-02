const express = require("express");
const router = express.Router();
const db = require("../db");

// Save RSVP
router.post("/", async (req, res) => {
  const { event_id, full_name, email, response } = req.body;

  try {
    await db.query(
      "INSERT INTO rsvp (event_id, full_name, email, response) VALUES (?, ?, ?, ?)",
      [event_id, full_name, email, response]
    );

    res.json({ message: "RSVP saved" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get RSVPs for event
router.get("/:event_id", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM rsvp WHERE event_id = ?", [
      req.params.event_id,
    ]);

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
