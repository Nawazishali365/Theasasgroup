import express from 'express';
import Contact from '../models/Contact.js';
import axios from 'axios';

const router = express.Router();

// Helper to get visual properties based on source
const getSourceMeta = (source) => {
    switch (source) {
        case 'Apex': return { color: 3447003, title: "🏛️ New Apex Partner Lead", footer: "Apex Strategic Board" };
        case 'SocketLogic': return { color: 5763719, title: "💻 SocketLogic Engineering Req", footer: "System ID: SL-9000" };
        case 'Ascend': return { color: 2596351, title: "🚀 New Ascend Growth Lead", footer: "Ascend Growth Engine" };
        case 'The Shield': return { color: 16766720, title: "⚖️ New Legal Shield Lead", footer: "The Shield Compliance" };
        default: return { color: 13995831, title: "🏛️ New Group Contact", footer: "The Asas Group Board" };
    }
};

// POST /api/contact - Submit contact form
router.post('/', async (req, res) => {
    try {
        const { name, email, inquiryType, message, details } = req.body;

        // Validate required fields
        if (!name || !email || !inquiryType) {
            return res.status(400).json({
                success: false,
                message: 'Name, email, and inquiry type are required'
            });
        }

        // Create new contact entry in database
        const contact = new Contact({
            name,
            email,
            inquiryType,
            message: message || '',
            details: details || {}
        });

        await contact.save();

        // Send notification to Discord webhook
        const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

        if (webhookUrl) {
            const meta = getSourceMeta(inquiryType);

            // Build dynamic fields from details object
            const dynamicFields = details ? Object.entries(details).map(([key, value]) => ({
                name: key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1'),
                value: String(value),
                inline: true
            })) : [];

            const payload = {
                embeds: [{
                    title: meta.title,
                    color: meta.color,
                    fields: [
                        { name: "Name", value: name, inline: true },
                        { name: "Contact", value: email, inline: true },
                        ...dynamicFields,
                        { name: "Message", value: message || "No details provided.", inline: false }
                    ],
                    footer: { text: meta.footer },
                    timestamp: new Date().toISOString()
                }]
            };

            try {
                await axios.post(webhookUrl, payload);
            } catch (webhookError) {
                console.error('Discord webhook error:', webhookError.message);
                // Don't fail the request if webhook fails
            }
        }

        res.status(201).json({
            success: true,
            message: 'Message received. The Board will review your inquiry.'
        });

    } catch (error) {
        console.error('Contact form error:', error);

        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: messages.join(', ')
            });
        }

        res.status(500).json({
            success: false,
            message: 'Server error. Please try again later.'
        });
    }
});

export default router;
