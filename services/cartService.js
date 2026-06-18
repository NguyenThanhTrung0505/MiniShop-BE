import db from "../config/db.js";
import prisma from "../utils/prisma.js";
export const addToCartService = async (user_id, product_id, quantity) => {
    const result = await prisma.cart_items.upsert({
        where: {
            user_id_product_id: {
                user_id: user_id,
                product_id: product_id,
            },
        },
        update: {
            quantity: {
                increment: quantity,
            },
        },
        create: {
            user_id: user_id,
            product_id: product_id,
            quantity: quantity,
        },
    });
    return { id: result.id || "update", user_id, product_id, quantity };
};
export const getNumberProductService = async (user_id) => {
    // const [result] = await db.query(
    //     "select sum(quantity) as totalQuantity from cart_items where user_id = ?",
    //     [user_id],
    // );
    const result = await prisma.cart_items.aggregate({
        _sum: {
            quantity: true,
        },
        where: {
            user_id: user_id,
        },
    });
    const finalNumber = result._sum.quantity || 0;
    return finalNumber;
};

export const getAllProductInCartService = async (user_id) => {
    // const [result] = await db.query(
    //     "SELECT products.*, cart_items.quantity FROM products INNER JOIN cart_items ON cart_items.product_id = products.id WHERE cart_items.user_id = ?",
    //     [user_id],
    // );
    const result = await prisma.cart_items.findMany({
        where: {
            user_id: user_id,
        },
        select: {
            products: true,
            quantity: true,
        },
    });
    const productsInCart = result.map((e) => ({
        ...e.products,
        quantity: e.quantity,
    }));
    return productsInCart;
};

export const updateCartItemQuantityService = async (
    user_id,
    product_id,
    new_quantity,
) => {
    // const [result] = await db.query(
    //     "UPDATE cart_items SET quantity = ? WHERE user_id = ? AND product_id = ?",
    //     [new_quantity, user_id, product_id],
    // );
    const result = await prisma.cart_items.updateMany({
        where: {
            user_id: user_id,
            product_id: product_id,
        },
        data: {
            quantity: new_quantity,
        },
    });
    return result;
};
