import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import "dotenv/config";

// 1. Tự động bóc tách các thành phần từ DATABASE_URL
const dbUrl = new URL(process.env.DATABASE_URL);

// 2. Cấu hình PrismaMariaDb Adapter (hỗ trợ cả MySQL)
const adapter = new PrismaMariaDb({
    host: dbUrl.hostname,
    port: parseInt(dbUrl.port) || 3306,
    user: dbUrl.username,
    // Decode password đề phòng trường hợp bạn có dùng ký tự đặc biệt đã được mã hóa như %40
    password: decodeURIComponent(dbUrl.password),
    database: dbUrl.pathname.substring(1), // substring(1) để bỏ dấu '/' ở đầu tên database
    connectionLimit: 5,
});

// 3. Khởi tạo PrismaClient
const prisma = new PrismaClient({ adapter });

export default prisma;
