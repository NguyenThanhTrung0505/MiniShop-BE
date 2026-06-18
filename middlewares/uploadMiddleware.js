// import multer from "multer";
// import path from "path";
// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         cb(null, "public/uploads/");
//     },
//     filename: (req, file, cb) => {
//         const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//         cb(null, uniqueSuffix + "-" + file.originalname);
//     },
// });
// export const upload = multer({ storage: storage });
import multer from "multer";

// Giữ file trên RAM (không lưu thẳng xuống ổ cứng nữa)
const storage = multer.memoryStorage();

export const upload = multer({
    storage: storage,
    // (Tuỳ chọn) Chặn nếu user upload file không phải là ảnh
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        } else {
            cb(new Error("Chỉ cho phép upload file ảnh!"), false);
        }
    },
});
