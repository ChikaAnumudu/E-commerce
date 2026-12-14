// FIX: Removed the mobile frontend 'expo-router' import completely to prevent backend server compilation failures

const errorHandler = (error, req, res, next) => {
    // If the status code is still 200 but an exception hit, override it to 500 Server Error
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

    res.status(statusCode);

    res.json({
        message: error.message,
        // Hide sensitive backend stack trace details if running in production mode
        stack: process.env.NODE_ENV === "production" ? null : error.stack,
    });
};

export default errorHandler;
