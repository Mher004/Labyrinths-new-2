import express from "express";
import {
  createEvent,
  getEventBySlug,
  getEvents,
} from "../controllers/eventController";
import authMiddleware from "../middlewares/authMiddleware";

const router = express.Router();

router.post("/events", authMiddleware, (req, res) => {
  createEvent(req, res).catch((err) => {
    console.error("Error in createEvent:", err);
    res.status(500).json({ error: "Internal server error" });
  });
});

router.get("/events", (req, res) => {
  getEvents(req, res).catch((err) => {
    console.error("Error in getEvents:", err);
    res.status(500).json({ error: "Internal server error" });
  });
});

router.get("/events/:slug", (req, res) => {
  getEventBySlug(req, res).catch((err) => {
    console.error("Error in getEventBySlug:", err);
    res.status(500).json({ error: "Internal server error" });
  });
});

export default router;
