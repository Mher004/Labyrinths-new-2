import Form, { IFormData } from "../models/formModel";

// Create a new form in the database
export const createForm = async (formData: IFormData) => {
  const form = new Form(formData); // Create a new instance of the Form model
  return await form.save(); // Save it to the database and return the saved form
};

// // Retrieve all forms (for the GET route)
// export const getForms = async () => {
//   return await Form.find(); // Retrieve all forms from the database
// };
