const transporter = require('../config/nodemailer.config');

const sendEmail = async (req, res) => {
  const { firstName, lastName, email, phoneNumber, address, message } = req.body;

  // const mailOptions = {
  //   from: process.env.EMAIL_USER,
  //   to: process.env.EMAIL_USER,
  //   replyTo: email,
  //   subject: 'New Message from Contact Form',
  //   text: `Name: ${firstName} ${lastName}
  //   Email: ${email}
  //   Phone Number: ${phoneNumber}
  //   Address: ${address}
  //   Message: ${message}`,
  // };

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: `${process.env.EMAIL_USER}, sophiaqureshi@verso.inc`,
    replyTo: email,
    subject: 'New Message from Contact Form',
    text: `Name: ${firstName} ${lastName}
    Email: ${email}
    Phone Number: ${phoneNumber}
    Address: ${address}
    Message: ${message}`,
};

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ message: 'Failed to send email', error });
  }
};

module.exports = { sendEmail };
