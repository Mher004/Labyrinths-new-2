import mongoose, { Schema, Document } from "mongoose";

export interface PostDocument extends Document {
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

const postSchema = new Schema<PostDocument>(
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

const Post =
  mongoose.models.Post || mongoose.model<PostDocument>("Post", postSchema);
export default Post;
