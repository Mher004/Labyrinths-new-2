const textConstants = {
  nodemailerHTML: (
    name: string,
    email: string,
    phone: number,
    message: string
  ) => `
        <div style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px; border-radius: 8px;">
          <div style="max-width: 600px; margin: auto; background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <h2 style="color: #9b0f0f;">New Contact Form Submission</h2>
            <p style="font-size: 16px;">You have a new submission from the contact form:</p>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <th style="text-align: left; background-color: #9b0f0f; color: white; padding: 10px; border-radius: 4px 4px 0 0;">Field</th>
                <th style="text-align: left; background-color: #9b0f0f; color: white; padding: 10px; border-radius: 4px 4px 0 0;">Details</th>
              </tr>
              <tr>
                <td style="border: 1px solid #ddd; padding: 8px;">Name</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${name}</td>
              </tr>
              <tr>
                <td style="border: 1px solid #ddd; padding: 8px;">Email</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${email}</td>
              </tr>
              <tr>
                <td style="border: 1px solid #ddd; padding: 8px;">Phone</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${phone}</td>
              </tr>
              <tr>
                <td style="border: 1px solid #ddd; padding: 8px;">Message</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${message}</td>
              </tr>
              <tr>
                <td style="border: 1px solid #ddd; padding: 8px;">Time</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${new Date().toLocaleString()}</td>
              </tr>
            </table>
          </div>
        </div>
      `,
};

export default textConstants;
