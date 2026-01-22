"use strict";
/**
 * Example: Main Application Entry Point
 *
 * This is a template for your main index.ts file.
 * Copy this to src/index.ts and customize as needed.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const database_1 = __importDefault(require("./config/database"));
// Load environment variables
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
// Middleware
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Health check endpoint
app.get('/health', (_req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        database: 'connected', // You can check actual connection status
    });
});
// API routes will be added here
// app.use('/api/v1/users', userRoutes);
// app.use('/api/v1/applications', applicationRoutes);
// app.use('/api/v1/documents', documentRoutes);
// app.use('/api/v1/services', serviceRoutes);
// Error handling middleware
app.use((err, _req, res, _next) => {
    console.error('Error:', err);
    res.status(500).json({
        error: {
            message: err.message || 'Internal server error',
        },
    });
});
// 404 handler
app.use((_req, res) => {
    res.status(404).json({
        error: {
            message: 'Route not found',
        },
    });
});
// Start server
async function startServer() {
    try {
        // Connect to database
        await (0, database_1.default)();
        // Start Express server
        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
            console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
            console.log(`🔗 Health check: http://localhost:${PORT}/health`);
        });
    }
    catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
}
// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    console.error('Unhandled Rejection:', err);
    process.exit(1);
});
// Start the application
startServer();
//# sourceMappingURL=index.example.js.map