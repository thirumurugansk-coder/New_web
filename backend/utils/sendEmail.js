const nodemailer = require("nodemailer");

/**
 * Generate a 6-digit random numeric OTP code
 */
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

/**
 * Send Google Gmail Verification OTP email via Nodemailer
 * @param {string} toEmail - Recipient email address
 * @param {string} otpCode - 6-digit OTP code
 */
const sendOTPEmail = async (toEmail, otpCode) => {
  const cleanEmail = toEmail.toLowerCase().trim();

  // 1. Try Configured Gmail SMTP if credentials exist
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"TourSafe AI Security" <${process.env.EMAIL_USER}>`,
      to: cleanEmail,
      subject: `🔒 Your Google Gmail Verification OTP Code: ${otpCode}`,
      text: `Your TourSafe AI 6-digit verification code is: ${otpCode}. Valid for 10 minutes.`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 28px; background: #0f172a; color: #ffffff; border-radius: 16px; max-width: 500px; margin: 0 auto; box-shadow: 0 10px 25px rgba(0,0,0,0.5);">
          <div style="text-align: center; margin-bottom: 20px;">
            <h2 style="color: #38bdf8; margin: 0; font-size: 24px; font-weight: 800;">TourSafe AI</h2>
            <p style="color: #94a3b8; font-size: 13px; margin-top: 4px;">Smart Safety & Intelligent Travel System</p>
          </div>
          <p style="color: #cbd5e1; font-size: 15px; margin-top: 16px; text-align: center;">
            Your 6-digit Google Gmail verification OTP code is:
          </p>
          <div style="text-align: center; margin: 24px 0;">
            <span style="font-size: 38px; letter-spacing: 10px; font-weight: 800; color: #34d399; background: #1e293b; padding: 14px 28px; display: inline-block; border-radius: 14px; border: 1px solid #334155;">
              ${otpCode}
            </span>
          </div>
          <p style="color: #94a3b8; font-size: 12px; text-align: center; margin-bottom: 0;">
            ⏱️ This verification code will expire in 10 minutes. Please do not share it with anyone.
          </p>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`[GMAIL SMTP SUCCESS] Dispatched OTP directly to Gmail (${cleanEmail}). MessageId: ${info.messageId}`);
    return { success: true, method: "gmail", messageId: info.messageId };
  }

  // 2. Fallback Ethereal SMTP for testing when Gmail credentials are not set
  const testAccount = await nodemailer.createTestAccount();
  const transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    secure: false,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });

  const info = await transporter.sendMail({
    from: '"TourSafe AI Security" <no-reply@toursafe.ai>',
    to: cleanEmail,
    subject: `🔒 Your Google Gmail Verification OTP Code: ${otpCode}`,
    text: `Your TourSafe AI 6-digit verification code is: ${otpCode}`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 24px; background: #0f172a; color: #ffffff; border-radius: 16px; max-width: 500px; margin: 0 auto;">
        <h2 style="color: #38bdf8; margin: 0;">TourSafe AI</h2>
        <p style="color: #cbd5e1; font-size: 14px; margin-top: 12px;">Your 6-digit Google Gmail verification code is:</p>
        <div style="text-align: center; margin: 20px 0;">
          <span style="font-size: 36px; letter-spacing: 8px; font-weight: bold; color: #34d399; background: #1e293b; padding: 12px 24px; display: inline-block; border-radius: 12px;">${otpCode}</span>
        </div>
        <p style="color: #94a3b8; font-size: 12px;">This code will expire in 10 minutes.</p>
      </div>
    `,
  });

  console.log(`[FALLBACK SMTP SUCCESS] Dispatched test OTP mail to ${cleanEmail}. Preview URL: ${nodemailer.getTestMessageUrl(info)}`);
  return { success: true, method: "ethereal", previewUrl: nodemailer.getTestMessageUrl(info) };
};

module.exports = { generateOTP, sendOTPEmail };
