const express = require("express");
const cors = require("cors");

const eventsRoute = require("./routes/events");
const rsvpRoute = require("./routes/rsvp");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/events", eventsRoute);
app.use("/api/rsvp", rsvpRoute);

// Start server
app.listen(3000, () => {
  console.log("🚀 Backend running at http://localhost:3000");
});
