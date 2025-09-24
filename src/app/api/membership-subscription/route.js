"use server"
import sendgrid from "@sendgrid/mail"

function json(data, init = {}) {
  return new Response(JSON.stringify(data), {
    headers: { "content-type": "application/json" },
    ...init,
  })
}

function getMissingEnvVars() {
  const required = ["SENDGRID_API_KEY", "SENDGRID_FROM_EMAIL", "SENDGRID_TARGET_EMAIL"]
  return required.filter((k) => !process.env[k])
}

sendgrid.setApiKey(process.env.SENDGRID_API_KEY)

export async function POST(req) {
  try {
    const body = await req.json()
    const name = (body?.name || "").toString().trim()
    const email = (body?.email || "").toString().trim()
    const phone = (body?.phone_number || "").toString().trim()
    const message = (body?.message || "").toString().trim()

    if (!name || name.length < 2 || name.length > 50) {
      return json({ error: "Invalid name" }, { status: 400 })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email || !emailRegex.test(email)) {
      return json({ error: "Invalid email" }, { status: 400 })
    }

    if (phone) {
      const digitsOnly = phone.replace(/\D/g, "")
      if (digitsOnly.length !== 10 || !/^[1-9]/.test(digitsOnly)) {
        return json({ error: "Invalid phone number" }, { status: 400 })
      }
    }

    if (message && message.length > 500) {
      return json({ error: "Message too long" }, { status: 400 })
    }

    const missing = getMissingEnvVars()
    if (missing.length) {
      return json({ error: `Missing SendGrid env vars: ${missing.join(", ")}` }, { status: 500 })
    }

    const from = process.env.SENDGRID_FROM_EMAIL
    const to = process.env.SENDGRID_TARGET_EMAIL

    const subject = `Verdure Atelier - Membership request from ${name}`

    const htmlContent = `
      <div style="max-width: 600px; margin: 0 auto; font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial; line-height: 1.6; color: #333;">
        <!-- Header -->
        <div style="background-color: #3a4f41; padding: 30px 20px; text-align: center; border-radius: 8px 8px 0 0;">
          <h1 style="margin: 0; color: white; font-size: 24px; font-weight: 600;">Verdure Atelier</h1>
          <p style="margin: 8px 0 0; color: #e8f5e8; font-size: 16px;">New Membership Request</p>
        </div>
        
        <!-- Main Content -->
        <div style="background-color: #ffffff; padding: 30px 20px; border: 1px solid #e5e5e5; border-top: none;">
          <h2 style="margin: 0 0 20px; color: #3a4f41; font-size: 20px; font-weight: 600;">Hi Verdure,</h2>
          
          <p style="margin: 0 0 20px; color: #666; font-size: 16px;">You have received a new membership request with the following details:</p>
          
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 6px; border-left: 4px solid #3a4f41; margin: 20px 0;">
            <div style="margin-bottom: 12px;">
              <strong style="color: #3a4f41; display: inline-block; width: 80px;">Name:</strong>
              <span style="color: #333;">${name}</span>
            </div>
            <div style="margin-bottom: 12px;">
              <strong style="color: #3a4f41; display: inline-block; width: 80px;">Email:</strong>
              <a href="mailto:${email}" style="color: #3a4f41; text-decoration: none;">${email}</a>
            </div>
            <div style="margin-bottom: 12px;">
              <strong style="color: #3a4f41; display: inline-block; width: 80px;">Phone:</strong>
              <span style="color: #333;">${phone || "-"}</span>
            </div>
            <div style="margin-top: 16px;">
              <strong style="color: #3a4f41; display: block; margin-bottom: 8px;">Message:</strong>
              <div style="background-color: white; padding: 12px; border-radius: 4px; border: 1px solid #e5e5e5; white-space: pre-wrap; color: #333;">${message || "-"}</div>
            </div>
          </div>
          
          <p style="margin: 20px 0 0; color: #666; font-size: 16px;">Thank you for choosing Verdure Atelier!</p>
        </div>
        
        <!-- Footer -->
        <div style="background-color: #f8f9fa; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; border: 1px solid #e5e5e5; border-top: none;">
          <p style="margin: 0; color: #999; font-size: 14px;">© 2025 Verdure Atelier. All rights reserved.</p>
        </div>
      </div>
    `

    await sendgrid.send({
      to,
      from,
      subject,
      html: htmlContent,
      replyTo: email,
    })

    return json({ ok: true })
  } catch (e) {
    console.error("SendGrid Error:", e)
    return json({ error: "Failed to send email", details: e?.message || String(e) }, { status: 500 })
  }
}
