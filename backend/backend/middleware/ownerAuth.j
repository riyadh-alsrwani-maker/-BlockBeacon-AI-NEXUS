"use strict";

const crypto = require("crypto");

function ownerAuth(req, res, next) {

    try {

        const ownerToken = req.headers["x-owner-token"];

        if (!ownerToken) {

            return res.status(401).json({
                success: false,
                message: "Owner authentication required"
            });

        }

        const configuredToken = process.env.OWNER_ACCESS_TOKEN;

        if (!configuredToken) {

            return res.status(503).json({
                success: false,
                message: "Owner security is not configured"
            });

        }

        const provided = Buffer.from(String(ownerToken));
        const expected = Buffer.from(String(configuredToken));

        if (
            provided.length !== expected.length ||
            !crypto.timingSafeEqual(provided, expected)
        ) {

            return res.status(403).json({
                success: false,
                message: "Access denied"
            });

        }

        req.ownerAuthenticated = true;

        next();

    } catch (error) {

        console.error("Owner authentication error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Security verification failed"
        });

    }

}

module.exports = ownerAuth;
