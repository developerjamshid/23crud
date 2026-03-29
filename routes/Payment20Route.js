const express = require("express");
const paymentRouter = express.Router();
const paymentController = require("../controller/Payment20.controller");

/**
 * @swagger
 * tags:
 *   - name: PaymentMethod
 *     description: To'lov usullarini boshqarish tizimi
 */


/**
 * @swagger
 * /payments/createPaymentMethod/:
 *   post:
 *     tags: [PaymentMethod]
 *     summary: Yangi to'lov usulini yaratish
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
 *                 example: "Naqd pul"
 *     responses:
 *       201:
 *         description: To'lov usuli yaratildi
 */
paymentRouter.post("/createPaymentMethod", paymentController.createPaymentMethod);


/**
 * @swagger
 * /payments/getPaymentMethods/:
 *   get:
 *     tags: [PaymentMethod]
 *     summary: Barcha to'lov usullarini olish
 *     responses:
 *       200:
 *         description: To'lov usullari ro'yxati
 */
paymentRouter.get("/getPaymentMethods", paymentController.getPaymentMethods);


/**
 * @swagger
 * /payments/getPaymentMethodById/{id}:
 *   get:
 *     tags: [PaymentMethod]
 *     summary: ID orqali to'lov usulini ko'rish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Topildi
 *       404:
 *         description: Topilmadi
 */
paymentRouter.get("/getPaymentMethodById/:id", paymentController.getPaymentMethodById);


/**
 * @swagger
 * /payments/updatePaymentMethod/{id}:
 *   put:
 *     tags: [PaymentMethod]
 *     summary: To'lov usulini tahrirlash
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
 *                 example: "Payme / Click"
 *     responses:
 *       200:
 *         description: Yangilandi
 */
paymentRouter.put("/updatePaymentMethod/:id", paymentController.updatePaymentMethod);


/**
 * @swagger
 * /payments/deletePaymentMethod/{id}:
 *   delete:
 *     tags: [PaymentMethod]
 *     summary: To'lov usulini o'chirish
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
paymentRouter.delete("/deletePaymentMethod/:id", paymentController.deletePaymentMethod);

module.exports = paymentRouter;
