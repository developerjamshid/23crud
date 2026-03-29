const express = require("express");
const cartRouter = express.Router();
const cartController = require("../controller/Cart18.controller");

/**
 * @swagger
 * tags:
 *   name: Cart
 *   description: Savat (Cart) tizimini boshqarish
 */


/**
 * @swagger
 * /carts/createCart:
 *   post:
 *     tags: [Cart]
 *     summary: Yangi savat yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - customer_id
 *               - status_id
 *             properties:
 *               customer_id:
 *                 type: integer
 *                 example: 10
 *               status_id:
 *                 type: integer
 *                 example: 1
 *               finished_at:
 *                 type: string
 *                 format: date-time
 *                 example: "2024-05-20T11:00:00Z"
 *     responses:
 *       201:
 *         description: Savat yaratildi
 *       400:
 *         description: Xato ma'lumot
 */
cartRouter.post("/createCart", cartController.createCart);


/**
 * @swagger
 * /carts/getCarts:
 *   get:
 *     tags: [Cart]
 *     summary: Barcha savatlarni olish
 *     responses:
 *       200:
 *         description: Savatlar ro'yxati
 */
cartRouter.get("/getCarts", cartController.getCarts);


/**
 * @swagger
 * /carts/getCartById/{id}:
 *   get:
 *     tags: [Cart]
 *     summary: ID orqali savatni olish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Savat topildi
 *       404:
 *         description: Savat topilmadi
 */
cartRouter.get("/getCartById/:id", cartController.getCartById);


/**
 * @swagger
 * /carts/updateCart/{id}:
 *   put:
 *     tags: [Cart]
 *     summary: Savat ma'lumotlarini yangilash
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
 *               status_id:
 *                 type: integer
 *                 example: 2
 *               finished_at:
 *                 type: string
 *                 format: date-time
 *                 example: "2024-05-20T11:00:00Z"
 *     responses:
 *       200:
 *         description: Savat yangilandi
 */
cartRouter.put("/updateCart/:id", cartController.updateCart);


/**
 * @swagger
 * /carts/deleteCart/{id}:
 *   delete:
 *     tags: [Cart]
 *     summary: Savatni o'chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Savat o'chirildi
 */
cartRouter.delete("/deleteCart/:id", cartController.deleteCart);

module.exports = cartRouter;
