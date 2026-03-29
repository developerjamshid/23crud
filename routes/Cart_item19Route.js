const express = require("express");
const cartItemRouter = express.Router();
const cartItemController = require("../controller/Cart_item19.controller");

/**
 * @swagger
 * tags:
 *   name: CartItem
 *   description: Savat ichidagi biletlarni boshqarish (CRUD)
 */


/**
 * @swagger
 * /items/createCartItem:
 *   post:
 *     tags: [CartItem]
 *     summary: Savatga yangi bilet qo'shish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - Ticket_id
 *               - cart_id
 *             properties:
 *               Ticket_id:
 *                 type: integer
 *                 example: 101
 *               cart_id:
 *                 type: integer
 *                 example: 5
 *     responses:
 *       201:
 *         description: Qo'shildi
 *       400:
 *         description: Xato ma'lumot
 */
cartItemRouter.post("/createCartItem", cartItemController.createCartItem);


/**
 * @swagger
 * /items/getCartItems:
 *   get:
 *     tags: [CartItem]
 *     summary: Barcha savat elementlarini ko'rish
 *     responses:
 *       200:
 *         description: Ro'yxat qaytdi
 */
cartItemRouter.get("/getCartItems", cartItemController.getCartItems);

/**
 * @swagger
 * /items/getCartItemById/{id}:
 *   get:
 *     tags: [CartItem]
 *     summary: ID orqali topish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Ma'lumot topildi
 *       404:
 *         description: Topilmadi
 */
cartItemRouter.get("/getCartItemById/:id", cartItemController.getCartItemById);

/**
 * @swagger
 * /items/updateCartItem/{id}:
 *   put:
 *     tags: [CartItem]
 *     summary: Elementni tahrirlash
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               Ticket_id:
 *                 type: integer
 *                 example: 102
 *               cart_id:
 *                 type: integer
 *                 example: 5
 *     responses:
 *       200:
 *         description: Yangilandi
 */
cartItemRouter.put("/updateCartItem/:id", cartItemController.updateCartItem);

/**
 * @swagger
 * /items/deleteCartItem/{id}:
 *   delete:
 *     tags: [CartItem]
 *     summary: Elementni o'chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: O'chirildi
 */
cartItemRouter.delete("/deleteCartItem/:id", cartItemController.deleteCartItem);

module.exports = cartItemRouter;
