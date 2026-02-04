import nodemailer from 'nodemailer';
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.example.com',
  port: process.env.EMAIL_PORT || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER || 'user@example.com',
    pass: process.env.EMAIL_PASS || 'password'
  }
});

export const sendEmail = async ({ to, subject, html }) => {
  if (!process.env.EMAIL_HOST) {
    console.log('Email skipped (EMAIL_HOST not set)', { to, subject });
    return;
  }

  await transporter.sendMail({
    from: 'IGWT PLATFORM <no-reply@igwtplatform.com>',
    to,
    subject,
    html
  });
};
