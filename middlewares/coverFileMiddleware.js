import sharp from "sharp";
import path from "path";
import fs from "fs";

// Trỏ đúng vào thư mục public/uploads của bạn
const uploadDir = path.join(import.meta.dirname, "../public/uploads/");

// Kiểm tra xem thư mục có tồn tại chưa, chưa có thì tạo
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

export const resizeAndConvertToWebp = async (req, res, next) => {
    // Nếu người dùng không upload ảnh (ví dụ khi update không đổi ảnh) thì cho qua luôn
    if (!req.file) return next();

    try {
        // Tạo tên file ngẫu nhiên (tương tự logic cũ của bạn) nhưng gắn đuôi .webp
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        const filename = `${uniqueSuffix}.webp`;
        const outputPath = path.join(uploadDir, filename);

        // Đưa buffer từ Multer vào Sharp, convert và lưu file xuống public/uploads
        await sharp(req.file.buffer)
            .webp({ quality: 80 }) // Nén chất lượng 80%
            .toFile(outputPath);

        // Gắn lại thông tin file để Controller của bạn gọi req.file.path là lấy được link
        req.file.filename = filename;
        // Chữ "/uploads/" này phải khớp với dòng app.use("/uploads", express.static(...)) trong server.js của bạn
        req.file.path = `/uploads/${filename}`;

        next(); // Chuyển sang middleware/controller tiếp theo
    } catch (error) {
        console.error("Lỗi khi convert ảnh:", error);
        next(error); // Ném lỗi cho errorHandle xử lý
    }
};
