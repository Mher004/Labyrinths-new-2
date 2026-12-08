import mongoose, { Schema, Document } from "mongoose";

export interface EventDocument extends Document {
  slug: string;
  title: {
    en: string;
    am: string;
  };
  content: {
    en: string;
    am: string;
  };
  image: string;
  createdAt?: Date;
}

const eventSchema = new Schema<EventDocument>(
  {
    slug: { type: String, unique: true, required: true },
    title: {
      en: { type: String, required: true },
      am: { type: String, required: true },
    },
    content: {
      en: { type: String, required: true },
      am: { type: String, required: true },
    },
    image: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

const Event =
  mongoose.models.Event || mongoose.model<EventDocument>("Event", eventSchema);
export default Event;
