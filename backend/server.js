require("dotenv").config();

const express = require("express");
const cors = require("cors");
const twilio = require("twilio");

const app = express();

app.use(cors());
app.use(express.json());

const client = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN
);

app.post("/sendSMS", async (req, res) => {

    const { number, message } = req.body;

    try {

        const sms = await client.messages.create({
            body: message,
            from: process.env.TWILIO_PHONE_NUMBER,
            to: number
        });

        console.log("SMS Sent:", sms.sid);

        res.json({
            success: true,
            sid: sms.sid
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            success: false,
            error: err.message
        });

    }

});

app.listen(5000, () => {
    console.log("🚀 Server running on http://localhost:5000");
});