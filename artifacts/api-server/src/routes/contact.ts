import { Router } from "express";
import { Resend } from "resend";

const router = Router();

router.post("/contact", async (req, res) => {
  const { name, email, phone, message } = req.body as {
    name: string;
    email: string;
    phone?: string;
    message: string;
  };

  if (!name || !email || !message) {
    res.status(400).json({ success: false, error: "Name, email and message are required" });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    res.status(500).json({ success: false, error: "Email service not configured" });
    return;
  }

  const resend = new Resend(apiKey);

  try {
    await resend.emails.send({
      from: "Naidu Photography Contact Form <onboarding@resend.dev>",
      to: ["naiduphotography1@gmail.com"],
      replyTo: email,
      subject: `New Enquiry from ${name}`,
      html: `
        <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #0d0d0d; color: #e0e0e0; border-radius: 8px; overflow: hidden;">
          <div style="background: #1a1a1a; padding: 28px 32px; border-bottom: 2px solid #c8a96e;">
            <h1 style="margin: 0; font-size: 20px; color: #c8a96e; letter-spacing: 3px; font-family: Georgia, serif;">NAIDU PHOTOGRAPHY</h1>
            <p style="margin: 4px 0 0; font-size: 12px; color: #888; letter-spacing: 1px;">New Website Enquiry</p>
          </div>
          <div style="padding: 32px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #2a2a2a; color: #888; font-size: 12px; width: 120px; letter-spacing: 1px;">NAME</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #2a2a2a; color: #fff; font-size: 14px; font-weight: 600;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #2a2a2a; color: #888; font-size: 12px; letter-spacing: 1px;">EMAIL</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #2a2a2a;"><a href="mailto:${email}" style="color: #c8a96e; text-decoration: none; font-size: 14px;">${email}</a></td>
              </tr>
              ${phone ? `<tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #2a2a2a; color: #888; font-size: 12px; letter-spacing: 1px;">PHONE</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #2a2a2a;"><a href="tel:${phone}" style="color: #c8a96e; text-decoration: none; font-size: 14px;">${phone}</a></td>
              </tr>` : ""}
              <tr>
                <td style="padding: 12px 0 0; color: #888; font-size: 12px; letter-spacing: 1px; vertical-align: top;">MESSAGE</td>
                <td style="padding: 12px 0 0; color: #e0e0e0; font-size: 14px; line-height: 1.7;">${message.replace(/\n/g, "<br>")}</td>
              </tr>
            </table>
          </div>
          <div style="background: #111; padding: 16px 32px; text-align: center; border-top: 1px solid #2a2a2a;">
            <p style="margin: 0; font-size: 11px; color: #555;">Sent from the Naidu Photography website contact form</p>
          </div>
        </div>
      `,
    });

    res.json({ success: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(500).json({ success: false, error: message });
  }
});

export default router;
