const errorHandler = (err, req, res, next) => {
    let status;
    let message;

    // Mongoose duplicate key error
    if (err.code === 11000) {
        status = 400;
        message = 'Duplicate field value entered';
    }

    // Mongoose validation error
    if (err.name === 'ValidationError') {
        status = 400;
        message = Object.values(err.errors).map((val) => val.message);
    }

    // CastError (invalid ObjectId)
    if (err.name === 'CastError') {
        status = 400;
        message = 'Invalid ID format';
    }

    // Default error
    res.status(status).json({
        success: false,
        message: message ?? err.message,
    });
};

export default errorHandler;
