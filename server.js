const express = require('express');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();
app.use(express.json());

// Serve static files (client)
app.use(express.static(path.join(__dirname)));

app.post('/send', async (req, res) => {
  const { to, subject, body } = req.body || {};
  if (!subject || !body) return res.status(400).send('Subject and body are required');

  // SMTP config via environment variables
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.FROM || user;

  if (!host || !user || !pass) {
    return res.status(500).send('SMTP configuration missing. Set SMTP_HOST, SMTP_USER, SMTP_PASS.');
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass }
  });

  const mailOptions = {
    from,
    to: to || '',
    subject,
    text: body
  };

  try {
    await transporter.sendMail(mailOptions);
    res.send('OK');
  } catch (err) {
    console.error('Send failed', err);
    res.status(500).send('Send failed: ' + err.message);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server started on http://localhost:${PORT}`));
