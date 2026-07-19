require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;
const DATA_FILE = path.join(__dirname, 'data.json');

// Helper to read data
function readData() {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    return { inquiries: [] };
  }
}

// Helper to write data
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

// Nodemailer transporter setup
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_APP_PASSWORD
  }
});

// API: Submit an inquiry / order
app.post('/api/inquiries', (req, res) => {
  const { name, email, type, details } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required" });
  }

  const data = readData();
  const newInquiry = {
    id: Date.now().toString(),
    name,
    email,
    type, // 'Custom Order' or 'Cart Checkout'
    details,
    date: new Date().toISOString(),
    status: 'New'
  };
  
  data.inquiries.push(newInquiry);
  writeData(data);

  // Send email to admin (owner)
  if (process.env.EMAIL_USER && process.env.EMAIL_APP_PASSWORD) {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `New Inquiry from ${name} (${type})`,
      text: `You have a new inquiry/order:\n\nName: ${name}\nEmail: ${email}\nType: ${type}\nDetails:\n${JSON.stringify(details, null, 2)}`
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error("Error sending admin notification:", error);
      }
    });
  }

  res.status(201).json({ success: true, inquiry: newInquiry });
});

// API: Admin Login
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'admin') {
    res.json({ success: true, token: 'fake-jwt-token' });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
});

// API: Get Inquiries (Admin)
app.get('/api/admin/inquiries', (req, res) => {
  // In a real app, we'd check the token here
  const data = readData();
  res.json({ inquiries: data.inquiries });
});

// API: Admin Reply via Email
app.post('/api/admin/reply', (req, res) => {
  const { inquiryId, toEmail, subject, text, brandColor = '#c4a162', emailBgColor = '#FDFBF7', emailInnerBgColor = '#ffffff' } = req.body;
  
  if (!process.env.EMAIL_USER || !process.env.EMAIL_APP_PASSWORD) {
    return res.status(500).json({ error: "Email credentials not configured in backend" });
  }

  // Format the text with basic HTML, preserving line breaks
  const formattedText = text.replace(/\n/g, '<br/>');

  const htmlTemplate = `
    <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; background-color: ${emailBgColor}; padding: 40px; border: 1px solid #eaeaea; color: #2D2C2A;">
      <div style="text-align: center; margin-bottom: 30px;">
        <h1 style="font-size: 28px; margin: 0; font-weight: normal; letter-spacing: 1px;">Creative Confection</h1>
        <p style="color: ${brandColor}; font-family: 'Arial', sans-serif; text-transform: uppercase; letter-spacing: 3px; font-size: 12px; margin-top: 4px;">by Deepa</p>
      </div>
      <div style="background-color: ${emailInnerBgColor}; padding: 30px; line-height: 1.8; font-family: 'Arial', sans-serif; font-size: 15px;">
        ${formattedText}
      </div>
      <div style="text-align: center; margin-top: 30px; font-size: 12px; color: #888; font-family: 'Arial', sans-serif;">
        <p>This email was sent by Creative Confection by Deepa.</p>
        <p>If you have any questions, please reply directly to this email.</p>
      </div>
    </div>
  `;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: toEmail,
    subject: subject,
    text: text, // Fallback plain text
    html: htmlTemplate
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error(error);
      return res.status(500).json({ error: "Failed to send email: " + error.message });
    }
    
    // Update status to replied
    const data = readData();
    const inquiry = data.inquiries.find(i => i.id === inquiryId);
    if (inquiry) {
      inquiry.status = 'Replied';
      writeData(data);
    }
    
    res.json({ success: true });
  });
});

// API: Admin Update Status (Payment + Order)
app.post('/api/admin/inquiries/:id/status', (req, res) => {
  const { id } = req.params;
  const { paymentStatus, paymentMethod, orderStatus } = req.body;

  const data = readData();
  const inquiry = data.inquiries.find(i => i.id === id);
  
  if (inquiry) {
    if (paymentStatus) inquiry.paymentStatus = paymentStatus;
    if (paymentMethod) inquiry.paymentMethod = paymentMethod;
    if (orderStatus) inquiry.orderStatus = orderStatus;
    
    writeData(data);
    res.json({ success: true, inquiry });
  } else {
    res.status(404).json({ error: "Inquiry not found" });
  }
});

// API: Test SMTP Setup
app.post('/api/admin/test-smtp', (req, res) => {
  const { testEmail, brandColor = '#c4a162', emailBgColor = '#FDFBF7', emailInnerBgColor = '#ffffff' } = req.body;

  if (!process.env.EMAIL_USER || !process.env.EMAIL_APP_PASSWORD) {
    return res.status(500).json({ error: "Email credentials not configured in backend" });
  }

  // Format the text with basic HTML, preserving line breaks
  const text = "This is a test email to verify your SMTP configuration is working correctly.";
  const formattedText = text.replace(/\n/g, '<br/>');

  const htmlTemplate = `
    <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; background-color: ${emailBgColor}; padding: 40px; border: 1px solid #eaeaea; color: #2D2C2A;">
      <div style="text-align: center; margin-bottom: 30px;">
        <h1 style="font-size: 28px; margin: 0; font-weight: normal; letter-spacing: 1px;">Creative Confection</h1>
        <p style="color: ${brandColor}; font-family: 'Arial', sans-serif; text-transform: uppercase; letter-spacing: 3px; font-size: 12px; margin-top: 4px;">by Deepa</p>
      </div>
      <div style="background-color: ${emailInnerBgColor}; padding: 30px; line-height: 1.8; font-family: 'Arial', sans-serif; font-size: 15px;">
        ${formattedText}
      </div>
      <div style="text-align: center; margin-top: 30px; font-size: 12px; color: #888; font-family: 'Arial', sans-serif;">
        <p>This email was sent by Creative Confection by Deepa.</p>
        <p>If you have any questions, please reply directly to this email.</p>
      </div>
    </div>
  `;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: testEmail,
    subject: "Test Mail from Creative Confection",
    text: text,
    html: htmlTemplate
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error("Test SMTP error:", error);
      return res.status(500).json({ error: "SMTP Error: " + error.message });
    }
    res.json({ success: true, message: "Test email sent successfully!" });
  });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
