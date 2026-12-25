
import nodemailer from "nodemailer";
import * as config from "../config/config.js";

const sendEmail = async (options) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: config.EMAIL_USER,
        pass: config.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"ETechCore Solution" <${config.EMAIL_USER}>`,
      to: options.email,
      subject: options.subject,
      html: options.html,
    };

    await transporter.sendMail(mailOptions);

    console.log("Email sent successfully");
  } catch (error) {
    console.error("Email Sending Error:", error.message);
    throw new Error("Email could not be sent");
  }
};

export default sendEmail;
