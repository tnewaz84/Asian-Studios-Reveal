import { NextResponse } from "next/server"
import { Resend } from "resend"

const resend = new Resend("re_af5L3agV_2tzrCoDJC6mPmqxauzTz3C4H")

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, service, message } = body

    // Send email to Asian Studios
    const { data, error } = await resend.emails.send({
      from: "Asian Studios Contact <onboarding@resend.dev>",
      to: "hello@asianstudios.com",
      replyTo: email,
      subject: `New Contact Form Submission - ${service}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #dc2626;">New Contact Form Submission</h2>
          <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Service Interested In:</strong> ${service}</p>
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap;">${message}</p>
          </div>
          <p style="color: #6b7280; font-size: 14px;">
            This email was sent from the Asian Studios contact form.
          </p>
        </div>
      `,
    })

    if (error) {
      console.error("[v0] Resend error:", error)
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    console.log("[v0] Email sent successfully:", data)
    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error("[v0] Error sending email:", error)
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
  }
}
