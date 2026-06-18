export const validate = (schema) => {
    return (req, res, next) => {
        try {
            schema.parse(req.body);
            next();
        } catch (error) {
            const errorMessages = JSON.parse(error.message);
            return res.status(400).json({
                error: "Dữ liệu không hợp lệ",
                details: errorMessages[0].message,
            });
        }
    };
};
