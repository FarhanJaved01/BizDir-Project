const { sendNewsletterSubscriptionEmail } = require('../utils/emailService');

const subscribe = async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ error: 'Email is required' });
    }

    try {
        // In a real app, you would save the email to a database here

        // Send confirmation email
        const result = await sendNewsletterSubscriptionEmail(email);

        if (result.success) {
            res.status(200).json({
                message: 'Subscription successful! Please check your email.',
                previewUrl: result.previewUrl // For testing purposes
            });
        } else {
            res.status(500).json({ error: 'Failed to send confirmation email' });
        }
    } catch (error) {
        console.error('Newsletter subscription error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

module.exports = {
    subscribe
};
