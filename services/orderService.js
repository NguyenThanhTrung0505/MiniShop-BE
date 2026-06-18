import { useId } from "react";
import db from "../config/db.js";
import prisma from "../utils/prisma.js";

export const createOrderService = async (
    userId,
    cartItems,
    totalPrice,
    orderInfo,
) => {
    try {
        const orderId = await prisma.$transaction(async (tx) => {
            const newOrder = await tx.orders.create({
                data: {
                    user_id: userId,
                    total_price: totalPrice,
                    name: orderInfo.name,
                    address: orderInfo.address,
                    city: orderInfo.city,
                    phone: orderInfo.phone,
                    email: orderInfo.email,
                    transport: orderInfo.transport,
                    payment: orderInfo.payment,
                },
            });
            for (let item of cartItems) {
                await tx.order_items.create({
                    data: {
                        order_id: newOrder.id,
                        product_id: item[0].id,
                        quantity: item[0].quantity,
                        price: item[0].price,
                    },
                });
            }
            return newOrder.id;
        });
        return orderId;
    } catch (error) {
        throw error;
    }
};

export const getProductsByIdService = async (user_id, product_id) => {
    const row = await prisma.cart_items.findFirst({
        where: {
            user_id: user_id,
            product_id: product_id,
        },
        select: {
            quantity: true,
            products: true,
        },
    });
    if (!row) return null;
    return { ...row.products, quantity: row.quantity };
};
