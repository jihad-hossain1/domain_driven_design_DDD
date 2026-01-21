"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.globalErrorHandler = void 0;
const globalErrorHandler = (err, req, res, next) => {
    console.error('[GlobalErrorHandler]:', err);
    // If response headers have already been sent, delegate to default Express handler
    if (res.headersSent) {
        return next(err);
    }
    // Handle known error types or defaults
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';
    return res.status(statusCode).json({
        status: 'error',
        statusCode,
        message,
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
};
exports.globalErrorHandler = globalErrorHandler;
