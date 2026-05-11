// =========================================
// YUVI NATURE PRODUCTS — api/enquiry.js
// Vercel Serverless Function (Backend)
// =========================================
// This file runs on Vercel's server — NOT in the browser.
// It receives form data from the frontend, validates it,
// and (optionally) sends an email notification.
//
// To enable email: set these env variables in Vercel dashboard:
//   EMAIL_USER  = your Gmail address (e.g. yuvinatureproducts@gmail.com)
//   EMAIL_PASS  = Gmail App Password (NOT your regular password)
//               → Go to Google Account → Security → App Passwords
// =========================================

const nodemailer = require('nodemailer');

/**
 * Vercel Serverless Function Handler
 * Route: POST /api/enquiry
 */
module.exports = async function handler(req, res) {
  // Allow only POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  // ---- Parse & validate body ----
  const { name, phone, email, enquiryType, message } = req.body || {};

  if (!name || !phone) {
    return res.status(400).json({
      success: false,
      message: 'Name and phone are required.',
    });
  }

  // ---- Log the enquiry (always works — visible in Vercel logs) ----
  console.log('=== NEW ENQUIRY ===');
  console.log(`Name:    ${name}`);
  console.log(`Phone:   ${phone}`);
  console.log(`Email:   ${email || 'Not provided'}`);
  console.log(`Type:    ${enquiryType}`);
  console.log(`Message: ${message || 'No message'}`);
  console.log(`Time:    ${new Date().toISOString()}`);
  console.log('==================');

  // ---- Send email (only if credentials are configured) ----
  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;

  if (emailUser && emailPass) {
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: emailUser,
          pass: emailPass,
        },
      });

      // Email to the business owner
      await transporter.sendMail({
        from: `"Yuvi Nature Products Website" <${emailUser}>`,
        to: emailUser,                          // sends to yourself
        replyTo: email || emailUser,
        subject: `New Enquiry: ${enquiryType} — from ${name}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 12px;">
            <h2 style="color: #2d5a27; border-bottom: 2px solid #7bbf5e; padding-bottom: 10px;">
              🌿 New Enquiry — Yuvi Nature Products
            </h2>
            <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
              <tr>
                <td style="padding: 10px; font-weight: bold; color: #6b4c2a; width: 35%;">Name</td>
                <td style="padding: 10px; color: #1a2e17;">${name}</td>
              </tr>
              <tr style="background: #f5f0e8;">
                <td style="padding: 10px; font-weight: bold; color: #6b4c2a;">Phone</td>
                <td style="padding: 10px; color: #1a2e17;">${phone}</td>
              </tr>
              <tr>
                <td style="padding: 10px; font-weight: bold; color: #6b4c2a;">Email</td>
                <td style="padding: 10px; color: #1a2e17;">${email || '—'}</td>
              </tr>
              <tr style="background: #f5f0e8;">
                <td style="padding: 10px; font-weight: bold; color: #6b4c2a;">Enquiry Type</td>
                <td style="padding: 10px; color: #1a2e17;">${enquiryType}</td>
              </tr>
              <tr>
                <td style="padding: 10px; font-weight: bold; color: #6b4c2a; vertical-align: top;">Message</td>
                <td style="padding: 10px; color: #1a2e17;">${message || '—'}</td>
              </tr>
            </table>
            <p style="margin-top: 20px; font-size: 12px; color: #999;">
              Received on ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
            </p>
          </div>
        `,
      });

      console.log('Email sent successfully.');
    } catch (emailErr) {
      // Don't fail the whole request just because email failed
      console.error('Email send error:', emailErr.message);
    }
  } else {
    console.log('Email not configured (EMAIL_USER / EMAIL_PASS not set). Skipping email.');
  }

  // ---- Always respond with success ----
  return res.status(200).json({
    success: true,
    message: 'Enquiry received! We will contact you within 24 hours.',
  });
};
