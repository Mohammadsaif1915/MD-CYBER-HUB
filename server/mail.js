import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// Create SMTP Transporter. Fallback to console logger if no credentials.
const getTransporter = () => {
  if (
    process.env.SMTP_HOST &&
    process.env.SMTP_PORT &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS
  ) {
    console.log('Using SMTP configuration from environment variables.');
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT, 10),
      secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  } else {
    console.log('No SMTP config found in env. Falling back to debug console transporter.');
    // Simulated transporter that logs to console
    return {
      sendMail: async (mailOptions) => {
        console.log('================= SIMULATED OUTGOING EMAIL =================');
        console.log(`FROM:    ${mailOptions.from || 'MD Cyber Hub <info.mdcyberhub@gmail.com>'}`);
        console.log(`TO:      ${mailOptions.to}`);
        console.log(`SUBJECT: ${mailOptions.subject}`);
        console.log('------------------------------------------------------------');
        console.log(mailOptions.text || mailOptions.html);
        console.log('============================================================');
        return { messageId: `mock-id-${Date.now()}` };
      },
    };
  }
};

const transporter = getTransporter();

// Helper to format custom fields for email
const formatCustomFields = (customFields) => {
  if (!customFields) return '';
  try {
    const fields = typeof customFields === 'string' ? JSON.parse(customFields) : customFields;
    const entries = Object.entries(fields);
    if (entries.length === 0) return '';
    return '\n\nAdditional Details:\n' + entries.map(([key, value]) => `- ${key}: ${value}`).join('\n');
  } catch (e) {
    return '';
  }
};

// Send email on enquiry receipt
export const sendEnquiryReceiptMail = async (enquiry) => {
  const customInfo = formatCustomFields(enquiry.custom_fields);
  const mailOptions = {
    from: `"MD Cyber Hub" <${process.env.SMTP_FROM || 'info.mdcyberhub@gmail.com'}>`,
    to: enquiry.email || '',
    subject: `Enquiry Received: ${enquiry.service_title} - MD Cyber Hub`,
    text: `Dear ${enquiry.name},

Thank you for contacting MD Cyber Hub. We have received your enquiry regarding: "${enquiry.service_title}".

Details Received:
- Phone: ${enquiry.phone}
- Message: ${enquiry.message || 'No additional message.'}${customInfo}

Our team is currently verifying the details and we will contact you shortly on your provided phone number (${enquiry.phone}).

Regards,
MD Cyber Hub Team
Shop No. 12, Main Bazar Road, Kolkata`,
  };

  if (!enquiry.email) {
    console.log(`Skipping receipt email since client ${enquiry.name} did not provide an email address.`);
    return;
  }

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Enquiry receipt email sent to ${enquiry.email}`);
  } catch (error) {
    console.error('Failed to send enquiry receipt email:', error.message);
  }
};

// Send email when marked completed
export const sendEnquiryCompletedMail = async (enquiry) => {
  const mailOptions = {
    from: `"MD Cyber Hub" <${process.env.SMTP_FROM || 'info.mdcyberhub@gmail.com'}>`,
    to: enquiry.email || '',
    subject: `Application Completed: ${enquiry.service_title} - MD Cyber Hub`,
    text: `Dear ${enquiry.name},

We are pleased to inform you that your request/application for "${enquiry.service_title}" has been successfully completed!

Thank you for choosing MD Cyber Hub for your digital services.

If you are satisfied with our assistance, we kindly ask you to share your feedback and recommend us to your friends, family, and neighbours. It helps us serve you better!

Regards,
MD Cyber Hub Team`,
  };

  if (!enquiry.email) {
    console.log(`Skipping completion email since client ${enquiry.name} did not provide an email address.`);
    return;
  }

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Completion email sent to ${enquiry.email}`);
  } catch (error) {
    console.error('Failed to send completion email:', error.message);
  }
};
