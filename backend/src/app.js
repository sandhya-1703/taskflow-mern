
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");
const rateLimit = require("express-rate-limit");

// Rate limiter: 5 authentication requests per 15 minutes per IP
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    message: {
        success: false,
        message: "Too many authentication attempts. Please try again after 15 minutes."
    },
    standardHeaders: true,
    legacyHeaders: false
});

const app = express();

// Security middleware
app.use(helmet());

// Allow frontend communication
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

// Parse JSON requests
app.use(express.json({ limit: "10kb" }));

// Health check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "TaskFlow API is running successfully"
    });
});

// Authentication APIs - rate limited
app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/tasks", taskRoutes);

app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON request"
        });
    }

    console.error(err);

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });
});


module.exports = app;
