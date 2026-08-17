import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, phone, facility, message, formType } = await req.json();

    const { error } = await resend.emails.send({
      from: 'Acme <onboarding@resend.dev>', // Resend's default testing address
      to: process.env.GMAIL_USER as string, // Your receiving email
      replyTo: email,
      subject: `New ${formType} Request: ${facility || name}`,
      html: `
        <h3>New Submission: ${formType}</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
        <p><strong>Facility:</strong> ${facility || 'N/A'}</p>
        <p><strong>Message:</strong><br/> ${message || 'No message provided.'}</p>
      `,
    });

    if (error) {
      console.error("Resend API Error:", error);
      return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
    }

    return NextResponse.json({ message: "Success" }, { status: 200 });
  } catch (error) {
    console.error("Internal Server Error:", error);
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 });
  }
}