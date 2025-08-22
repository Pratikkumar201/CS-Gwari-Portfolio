import nodemailer from 'nodemailer';

export async function POST(request) {
  const { name, email, message } = await request.json();

  if (!name || !email || !message) {
    return new Response(JSON.stringify({ error: 'Missing fields' }), { status: 400 });
  }

  // Create transporter (use your email SMTP details)
  let transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',  // For Gmail
    port: 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,  // Your email address from env
      pass: process.env.EMAIL_PASS,  // Your email password or app password from env
    },
  });

  try {
    await transporter.sendMail({
      from: `"${name}" <${email}>`, // sender info
      to: process.env.EMAIL_USER,   // your email where to receive messages
      subject: `New message from ${name} via Portfolio Contact Form`,
      text: message,
      html: `<p>${message}</p><br/><p>From: ${name} (${email})</p>`,
    });

    return new Response(JSON.stringify({ message: 'Email sent successfully' }), { status: 200 });
  } catch (error) {
    console.error(error);
    return new Response(JSON.stringify({ error: 'Error sending email' }), { status: 500 });
  }
}
