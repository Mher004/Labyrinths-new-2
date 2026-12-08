import { Request, Response } from "express";
import Event from "../models/Events";

// Get all events
export const getEvents = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const lang = (req.query.lang as string) || "en";

    if (!["en", "am"].includes(lang)) {
      return res.status(400).json({ error: "Invalid language parameter" });
    }

    // Fetch events sorted by `createdAt` in descending order
    const events = await Event.find().sort({ createdAt: -1 });

    const translatedEvents = events.map((event) => ({
      id: event._id,
      slug: event.slug,
      title: event.title[lang as "en" | "am"],
      content: event.content[lang as "en" | "am"],
      image: event.image,
      createdAt: event.createdAt, // Include for frontend sorting if needed
    }));

    return res.status(200).json(translatedEvents);
  } catch (error) {
    console.error("Error retrieving events:", error);
    return res.status(500).json({ error: "Failed to retrieve events" });
  }
};

// Get a single event by slug
export const getEventBySlug = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { slug } = req.params;
    const lang = (req.query.lang as string) || "en";

    if (!["en", "am"].includes(lang)) {
      return res.status(400).json({ error: "Invalid language parameter" });
    }

    const event = await Event.findOne({ slug });

    if (!event) {
      return res.status(404).json({ error: "Event not found" });
    }

    return res.status(200).json({
      id: event._id,
      slug: event.slug,
      title: event.title[lang as "en" | "am"],
      content: event.content[lang as "en" | "am"],
      image: event.image,
      createdAt: event.createdAt,
    });
  } catch (error) {
    console.error("Error retrieving event:", error);
    return res.status(500).json({ error: "Failed to retrieve event" });
  }
};

// Create a new event
export const createEvent = async (
  req: Request,
  res: Response
): Promise<Response> => {
  try {
    const { title, content, image, slug } = req.body;

    if (!title?.en || !title?.am || !content?.en || !content?.am || !image) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Validate slug format
    const isValidSlug = /^[a-zA-Z0-9-]+$/.test(slug);
    if (!isValidSlug) {
      return res.status(400).json({ error: "Invalid slug format" });
    }

    // Check if slug already exists
    const existingEvent = await Event.findOne({ slug });
    if (existingEvent) {
      return res.status(400).json({ error: "Slug already exists" });
    }

    const newEvent = new Event({
      slug,
      title,
      content,
      image,
    });

    const savedEvent = await newEvent.save();

    return res.status(201).json({
      message: "Event created successfully",
      event: savedEvent,
    });
  } catch (error) {
    console.error("Error creating event:", error);
    return res.status(500).json({ error: "Failed to create event" });
  }
};
