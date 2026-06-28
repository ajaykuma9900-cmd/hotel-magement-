import { sendEmail } from '../utils/sendEmail.js';

export async function sendCustomEmail(req, res) {
  const { to, subject, message } = req.body;
  await sendEmail({ to, subject, html: `<p>${String(message).replace(/[<>]/g, '')}</p>` });
  res.json({ message: 'Email sent' });
}
