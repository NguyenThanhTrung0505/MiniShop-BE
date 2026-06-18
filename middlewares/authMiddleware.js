import jwt from "jsonwebtoken";
import "dotenv/config";
const SECRET_KEY = process.env.API_KEY;
// 1. Middleware kiểm tra xem có Token không
export const verifyToken = (req, res, next) => {
    // Lấy token từ Header của request (Postman -> tab Authorization -> Bearer Token)
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Vui lòng đăng nhập!" });
    }

    const token = authHeader.split(" ")[1]; // Lấy phần token đằng sau chữ Bearer

    try {
        // Dùng chìa khóa bí mật để giải mã token
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = decoded; // Lưu thông tin user (id, role) vào req để các route sau dùng
        next();
    } catch (error) {
        return res
            .status(403)
            .json({ error: "Token không hợp lệ hoặc đã hết hạn!" });
    }
};
export const checkAdmin = (req, res, next) => {
    // req.user được tạo ra từ middleware verifyToken chạy ngay trước đó
    if (req.user && req.user.role === "admin") {
        next();
    } else {
        return res
            .status(403)
            .json({ error: "Chỉ Admin mới có quyền thực hiện!" });
    }
};
