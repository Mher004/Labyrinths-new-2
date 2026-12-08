import { Router } from "express";
import { submitForm } from "../controllers/formController";

const router = Router();

// Route for handling form submissions
router.post("/forms", submitForm);

export default router;
