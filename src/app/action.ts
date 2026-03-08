"use server";

export async function handleContactForm(data: { name: string, email: string, message: string }) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000); // 8 second timeout

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
body: JSON.stringify({
  from: "Portfolio <onboarding@resend.dev>",
  to: "jerryrhq@gmail.com",
  subject: `💼 New Inquiry: ${data.name}`,
  html: `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
      <div style="background-color: #10b981; padding: 20px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px;">New Project Inquiry</h1>
      </div>
      <div style="padding: 30px; background-color: #ffffff;">
        <p style="color: #6b7280; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px;">Contact Details</p>
        <h2 style="color: #111827; margin: 0 0 20px 0; border-bottom: 1px solid #f3f4f6; padding-bottom: 20px;">
          ${data.name} <br />
          <span style="font-size: 16px; font-weight: normal; color: #10b981;">${data.email}</span>
        </h2>
        
        <p style="color: #6b7280; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px;">Message</p>
        <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; color: #374151; line-height: 1.6;">
          ${data.message.replace(/\n/g, '<br />')}
        </div>
      </div>
      <div style="background-color: #f3f4f6; padding: 15px; text-align: center; font-size: 12px; color: #9ca3af;">
        Sent from your Next.js Portfolio v2026
      </div>
    </div>
  `,
}),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Resend API refused the request:", errorText);
      return { success: false };
    }

    const result = await response.json();
    console.log("✅ SUCCESS! Email ID:", result.id);
    return { success: true };

  } catch (err: any) {
    if (err.name === 'AbortError') {
      console.error("❌ Connection timed out. The Resend API took too long to respond.");
    } else {
      console.error("❌ Network Error:", err.message);
    }
    return { success: false };
  }
}