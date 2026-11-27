
import { createHash, randomInt } from "node:crypto";

export function generateOtp() {
  return randomInt(100000, 1000000).toString();
}

export function hashOtp(code: string) {
  return createHash("sha256").update(code).digest("hex");
}

export function verifyOtpHash(code: string, storedHash: string) {
  return hashOtp(code) === storedHash;
}

export async function sendEmailOtp(email: string, code: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !from) {
    throw new Error(
      "Email delivery is not configured. Add RESEND_API_KEY and RESEND_FROM_EMAIL."
    );
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [email],
      subject: "Your CREWSPACE verification code",
      html: `
        <div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;padding:28px;color:#292B2E">
          <h2 style="margin-bottom:8px">Welcome to CREWSPACE</h2>
          <p>Use this verification code to complete your signup:</p>
          <div style="font-size:32px;font-weight:700;letter-spacing:8px;padding:18px 0">${code}</div>
          <p>This code expires in 10 minutes. Do not share it with anyone.</p>
          <p style="color:#777;font-size:13px">If you did not request this code, you can ignore this email.</p>
        </div>
      `,
    }),
  });

  if (!response.ok) {
    const details = await response.text();
    console.error("Resend email delivery failed:", details);
    throw new Error("Could not send verification email.");
  }
}
