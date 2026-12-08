import { Request, Response, NextFunction } from "express";
import { ValidationError } from "joi";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import textConstants from "../utils/textConstants";
import { submissionSchema } from "../utils/validationSchemas";
import { createForm } from "../services/formService";

dotenv.config();

// Nodemailer setup
const transporter = nodemailer.createTransport({
  service: "gmail",
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const submitForm = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // Validate the request body
    await submissionSchema.validateAsync(req.body);

    const { name, email, phone, message } = req.body;

    // Create a new form in the database
    const newForm = await createForm({ name, email, phone, message });

    // Send email notification
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.NOTIFY_USER,
      subject: "New Contact Form Submission",
      html: textConstants.nodemailerHTML(name, email, phone, message),
    };

    // Await email sending completion using async/await
    await transporter.sendMail(mailOptions);

    // Return a success message after email is sent
    res.json({
      success: true,
      message: "Thank you for contacting us. We will get back to you soon.",
      data: newForm, // Return the stored form data
    });
  } catch (error) {
    if (error instanceof ValidationError) {
      // Return validation error to the user
      res
        .status(400)
        .json({ success: false, message: error.details[0].message });
    } else {
      // Pass any other errors to the error handling middleware
      next(error);
    }
  }
};
