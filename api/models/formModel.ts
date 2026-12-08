import mongoose, { Schema, Document } from "mongoose";

// Define the plain form data interface
export interface IFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

// Extend IFormData to include Mongoose document properties
export interface IForm extends IFormData, Document {}

const formSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    message: { type: String, required: true },
  },
  { timestamps: true }
);

// Export the form model
export default mongoose.model<IForm>("Form", formSchema);
