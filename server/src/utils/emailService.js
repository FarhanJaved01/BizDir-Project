const nodemailer = require('nodemailer');

// Create a transporter using Ethereal for testing
// In production, you would use real SMTP credentials
const createTransporter = async () => {
    // Generate test SMTP service account from ethereal.email
    // Only needed if you don't have a real mail account for testing
    const testAccount = await nodemailer.createTestAccount();

    // create reusable transporter object using the default SMTP transport
    const transporter = nodemailer.createTransport({
        host: "smtp.ethereal.email",
        port: 587,
        secure: false, // true for 465, false for other ports
        auth: {
            user: testAccount.user, // generated ethereal user
            pass: testAccount.pass, // generated ethereal password
        },
    });

    return transporter;
};

const sendNewsletterSubscriptionEmail = async (email) => {
    try {
        const transporter = await createTransporter();

        // send mail with defined transport object
        const info = await transporter.sendMail({
            from: '"BizDir Newsletter" <newsletter@bizdir.com>', // sender address
            to: email, // list of receivers
            subject: "Welcome to BizDir Newsletter!", // Subject line
            text: "Thank you for subscribing to the BizDir newsletter. You will now receive the latest updates and offers directly in your inbox.", // plain text body
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #6366f1; text-align: center;">Welcome to BizDir!</h2>
          <p>Hi there,</p>
          <p>Thank you for subscribing to our newsletter. We're excited to have you on board!</p>
          <p>You will now be the first to know about:</p>
          <ul>
            <li>New business listings in your area</li>
            <li>Exclusive offers and deals</li>
            <li>Community updates</li>
          </ul>
          <p>Stay tuned!</p>
          <p style="color: #666; font-size: 12px; margin-top: 30px; text-align: center;">
            &copy; ${new Date().getFullYear()} BizDir. All rights reserved.
          </p>
        </div>
      `, // html body
        });

        console.log("Message sent: %s", info.messageId);
        // Preview only available when sending through an Ethereal account
        console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));

        return { success: true, messageId: info.messageId, previewUrl: nodemailer.getTestMessageUrl(info) };
    } catch (error) {
        console.error("Error sending email:", error);
        return { success: false, error: error.message };
    }
};

module.exports = {
    sendNewsletterSubscriptionEmail
};
