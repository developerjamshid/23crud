const express = require("express");
const deliveryRouter = express.Router();
const deliveryController = require("../controller/Delivery21.controller");

/**
 * @swagger
 * tags:
 *   - name: DeliveryMethod
 *     description: "Yetkazib berish usullarini boshqarish (Masalan: Kuryer, Pochtomat, Olib ketish)"
 */


/**
 * @swagger
 * /deliveries/createDeliveryMethod:
 *   post:
 *     tags: [DeliveryMethod]
 *     summary: Yangi yetkazib berish usulini yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Kuryer orqali yetkazish"
 *     responses:
 *       201:
 *         description: Yaratildi
 */
deliveryRouter.post("/createDeliveryMethod", deliveryController.createDeliveryMethod);


/**
 * @swagger
 * /deliveries/getDeliveryMethods:
 *   get:
 *     tags: [DeliveryMethod]
 *     summary: Barcha yetkazib berish usullarini olish
 *     responses:
 *       200:
 *         description: Ro'yxat qaytarildi
 */
deliveryRouter.get("/getDeliveryMethods", deliveryController.getDeliveryMethods);


/**
 * @swagger
 * /deliveries/getDeliveryMethodById/{id}:
 *   get:
 *     tags: [DeliveryMethod]
 *     summary: ID bo'yicha olish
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
deliveryRouter.get("/getDeliveryMethodById/:id", deliveryController.getDeliveryMethodById);


/**
 * @swagger
 * /deliveries/updateDeliveryMethod/{id}:
 *   put:
 *     tags: [DeliveryMethod]
 *     summary: Ma'lumotni tahrirlash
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
 *               name:
 *                 type: string
 *                 example: "O'zi olib ketish (Self-pickup)"
 *     responses:
 *       200:
 *         description: Yangilandi
 */
deliveryRouter.put("/updateDeliveryMethod/:id", deliveryController.updateDeliveryMethod);


/**
 * @swagger
 * /deliveries/deleteDeliveryMethod/{id}:
 *   delete:
 *     tags: [DeliveryMethod]
 *     summary: O'chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Muvaffaqiyatli o'chirildi
 */
deliveryRouter.delete("/deleteDeliveryMethod/:id", deliveryController.deleteDeliveryMethod);


module.exports = deliveryRouter;
