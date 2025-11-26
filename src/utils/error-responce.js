export function errorRes(res, error) {
    const statusCode = error.statusCode || 500;
    const message = error.message;
    return res.status(statusCode).json({
        statusCode,
        message
    })
}