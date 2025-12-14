"use server";

import { render } from "@react-email/render";
import { transporter } from "@/features/mail/lib/mailer";
import { RegisterEmail } from "@/features/mail/templates/register-email";

export async function sendEmailAction(_, formData) {
  const to = formData.get("email");
  const userName = formData.get("name") || "ผู้ใช้งาน";

  if (!to) {
    return { success: false, error: "Email is required" };
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const emailHtml = await render(
    <RegisterEmail userName={userName} appUrl={appUrl} />
  );

  await transporter.sendMail({
    from: `"Pool Villas" <${process.env.EMAIL_USER}>`,
    to,
    subject: "ยินดีต้อนรับสู่ Pool Villas! 🏖️",
    html: emailHtml,
  });

  return { success: true };
}
