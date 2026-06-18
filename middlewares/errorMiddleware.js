export const errorHandle = (err, req, res, next) => {
    console.error(err.stack);
    const statusCode = err.statusCode || 500;
    const message = err.message || "Lỗi máy chủ nội bộ!";

    res.status(statusCode).json({
        status: "error",
        statusCode: statusCode,
        message: message,
    });
};
