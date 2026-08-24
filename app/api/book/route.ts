import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { firstName, lastName, email, phone, service, reason } = await req.json();

    const { error } = await resend.emails.send({
      from: 'Acme <onboarding@resend.dev>', // Resend's default testing address
      to: process.env.GMAIL_USER as string, // Your authorized receiving email
      replyTo: email,
      subject: `New Appointment Request: ${service}`,
      html: `
        <h3>New Appointment Request</h3>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Requested Service:</strong> ${service}</p>
        <p><strong>Reason for Visit:</strong><br/> ${reason || 'Not provided'}</p>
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