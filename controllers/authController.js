import { registerService, loginService } from "../services/authService.js";
import { catchAsync } from "../utils/catchAsync.js";

export const register = catchAsync(async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password)
        throw { statusCode: 400, message: "Thiếu thông tin!" };
    const newUser = await registerService(username, password);
    res.status(201).json({ message: "Đăng ký thành công", data: newUser });
});

export const login = catchAsync(async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password)
        throw { statusCode: 400, message: "Thiếu thông tin!" };
    const result = await loginService(username, password);
    res.json({ message: "Đăng nhập thành công", data: result });
});
