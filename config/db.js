import mysql from "mysql2/promise";
import "dotenv/config";
// Khởi tạo Connection Pool cho MySQL
const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER, // XAMPP mặc định tài khoản là root
    password: process.env.DB_PASSWORD, // XAMPP mặc định không có mật khẩu
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

// Test thử kết nối (Không bắt buộc nhưng nên có để dễ debug)
db.getConnection()
    .then((connection) => {
        console.log("✅ Đã kết nối thành công tới MySQL!");
        connection.release(); // Nhả connection lại cho pool
    })
    .catch((err) => {
        console.error("❌ Lỗi kết nối MySQL: ", err);
    });

export default db;
