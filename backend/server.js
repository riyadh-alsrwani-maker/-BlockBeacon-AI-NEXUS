"use strict";

require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const app = express();

const PORT = process.env.PORT || 3000;

app.disable("x-powered-by");

app.use(helmet());

app.use(cors({
    origin: process.env.FRONTEND_URL || false,
    credentials: true
}));

app.use(express.json({
    limit: "20kb"
}));

app.use(express.urlencoded({
    extended: false,
    limit: "20kb"
}));

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-7",
    legacyHeaders: false
});

app.use("/api", limiter);

// الصفحة الرئيسية
app.get("/", (req, res) => {
    res.json({
        project: "NEXUS PAY AI",
        version: "1.0.0",
        status: "operational",
        message: "Welcome to NEXUS PAY AI Central System"
    });
});

// فحص صحة النظام
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        system: "NEXUS PAY AI",
        status: "healthy",
        timestamp: new Date().toISOString()
    });
});

// معالجة الأخطاء
app.use((err, req, res, next) => {
    console.error("System Error:", err.message);

    res.status(500).json({
        success: false,
        error: "Internal Server Error"
    });
});

// تشغيل الخادم
app.listen(PORT, () => {
    console.log("--------------------------------");
    console.log(" NEXUS PAY AI");
    console.log(" Central Backend Started");
    console.log(" Port:", PORT);
    console.log("--------------------------------");
});
