const express = require("express");
const cardRouter = express.Router();
const cardController = require("../controller/CustomerCard15.controller");

/**
 * @swagger
 * tags:
 *   - name: CustomerCard
 *     description: Mijoz bank kartalarini boshqarish
 */


/**
 * @swagger
 * /customerCards/createCard:
 *   post:
 *     tags: [CustomerCard]
 *     summary: Yangi karta qo'shish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - customer_id
 *               - name
 *               - number
 *             properties:
 *               customer_id:
 *                 type: integer
 *                 example: 1
 *               name:
 *                 type: string
 *                 example: "Uzcard"
 *               phone:
 *                 type: string
 *                 example: "+998901234567"
 *               number:
 *                 type: string
 *                 example: "8600123456789012"
 *               year:
 *                 type: string
 *                 example: "2028"
 *               month:
 *                 type: string
 *                 example: "12"
 *               is_active:
 *                 type: boolean
 *                 example: true
 *               is_main:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       201:
 *         description: Karta muvaffaqiyatli qo'shildi
 */
cardRouter.post("/createCard", cardController.createCard);


/**
 * @swagger
 * /customerCards/getCards:
 *   get:
 *     tags: [CustomerCard]
 *     summary: Barcha kartalarni olish
 *     responses:
 *       200:
 *         description: Kartalar ro'yxati
 */
cardRouter.get("/getCards", cardController.getCards);


/**
 * @swagger
 * /customerCards/getCardById/{id}:
 *   get:
 *     tags: [CustomerCard]
 *     summary: ID orqali kartani ko'rish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Karta topildi
 *       404:
 *         description: Karta topilmadi
 */
cardRouter.get("/getCardById/:id", cardController.getCardById);


/**
 * @swagger
 * /customerCards/updateCard/{id}:
 *   put:
 *     tags: [CustomerCard]
 *     summary: Karta ma'lumotlarini yangilash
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
 *               is_active:
 *                 type: boolean
 *                 example: false
 *               is_main:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Yangilandi
 */
cardRouter.put("/updateCard/:id", cardController.updateCard);


/**
 * @swagger
 * /customerCards/deleteCard/{id}:
 *   delete:
 *     tags: [CustomerCard]
 *     summary: Kartani o'chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Karta o'chirildi
 */
cardRouter.delete("/deleteCard/:id", cardController.deleteCard);

module.exports = cardRouter;
