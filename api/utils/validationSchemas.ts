import Joi from "joi";

export const submissionSchema = Joi.object({
  name: Joi.string().required().messages({
    "string.empty": "Name is required",
  }),
  email: Joi.string()
    .email({ tlds: { allow: false } })
    .required()
    .messages({
      "string.email": "Invalid email",
      "string.empty": "Email is required",
    }),
  phone: Joi.string()
    .pattern(/^\+374\d{8}$/)
    .required()
    .messages({
      "string.pattern.base": "Phone number must be in the format +374XXXXXXXX",
      "string.empty": "Phone number is required",
    }),
  message: Joi.string().required().messages({
    "string.empty": "Message is required",
  }),
});
