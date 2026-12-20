const nodemailer = require('nodemailer');

// Gmail App Password (2-Step Verification on -> Google Account -> App passwords)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

transporter.verify((error) => {
  if (error) {
    console.error('Error connecting to email server:', error.message);
  } else {
    console.log('Email server is ready to send messages');
  }
});

const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"My Shop" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    });
    console.log('Message sent:', info.messageId);
    return true;
  } catch (error) {
    console.error('Error sending email:', error.message);
    return false;
  }
};

async function orderReceipt(
  customer_name,
  customer_email,
  address,
  phone,
  item_name,
  item_price
) {

  const subject = "Order Confirmation - Your Store";

  const text = `
Hello ${customer_name},

Your order has been successfully placed!

Order Details:
Item: ${item_name}
Price: Rs. ${item_price}

Customer Details:
Name: ${customer_name}
Email: ${customer_email}
Address: ${address}
Phone: ${phone}

Thank you for shopping with us!
`;

  const html = `
    <h2>Order Confirmation!</h2>

    <p>Hello <b>${customer_name}</b>,</p>

    <p>Your order has been successfully placed.</p>

    <h3>Order Details</h3>

    <p><b>Item:</b> ${item_name}</p>
    <p><b>Price:</b> Rs. ${item_price}</p>

    <h3>Customer Details</h3>

    <p><b>Name:</b> ${customer_name}</p>
    <p><b>Email:</b> ${customer_email}</p>
    <p><b>Address:</b> ${address}</p>
    <p><b>Phone:</b> ${phone}</p>

    <p>Thank you for shopping with us!</p>
  `;

  return await sendEmail(customer_email, subject, text, html);
}




module.exports = {transporter, sendEmail, orderReceipt};