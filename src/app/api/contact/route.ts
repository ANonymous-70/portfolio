import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }

    // Configure nodemailer transporter using environment variables
    // For Vercel, the user must add EMAIL_HOST, EMAIL_USER, EMAIL_PASS in settings
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // We send an email to the user's unified inbox
    const targetEmail = 'saideepthi.vemula9@gmail.com';

    await transporter.sendMail({
      from: process.env.EMAIL_USER || targetEmail, // Default sender
      to: targetEmail, // Send to inbox
      replyTo: email,
      subject: `Portfolio Contact Form: Message from ${name}`,
      text: `You have received a new contact form submission from your portfolio website.\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Email transponder error:', error);
    // Even if it fails, we return a 500 so the frontend can show the error state properly.
    return NextResponse.json({ error: 'Failed to send message.' }, { status: 500 });
  }
}
