import db from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import "dotenv/config";
import prisma from "../utils/prisma.js";
const SECRET_KEY = process.env.API_KEY;

export const registerService = async (username, password) => {
    try {
        const existingUser = await prisma.users.findUnique({
            where: { username: username },
        });
        if (existingUser) {
            throw { statusCode: 400, message: "Tên đăng nhập đã tồn tại!" };
        }
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        const newUser = await prisma.users.create({
            data: {
                username: username,
                password: hashedPassword,
            },
        });
        return { id: newUser.id, username };
    } catch (error) {
        throw error;
    }
};

export const loginService = async (username, password) => {
    let user;
    try {
        user = await prisma.users.findUniqueOrThrow({
            where: { username: username },
        });
    } catch (error) {
        throw { statusCode: 401, message: "Sai tên đăng nhập!", error };
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw { statusCode: 401, message: "Sai mật khẩu!" };
    }
    const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY, {
        expiresIn: "12h",
    });
    return { token, username: user.username, role: user.role, id: user.id };
};
