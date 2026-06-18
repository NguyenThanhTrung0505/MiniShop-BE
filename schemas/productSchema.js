import { z } from "zod";
export const productSchema = z.object({
    name: z
        .string()
        .min(3, "Tên sản phẩm phải có ít nhất 3 kí tự")
        .max(100, "Tên sản phẩm quá dài"),
    price: z.coerce.number().positive("Giá tiền phải lớn hơn 0"),
});

export const orderSchema = z.object({
    totalPrice: z.number().positive("Tổng tiền không hợp lệ"),
    cartItems: z
        .array(
            z.object({
                productIs: z.number(),
                quantity: z.number().min(1, "Số lượng ít nhất là 1"),
                price: z.number().positive(),
            }),
        )
        .min(0),
});
