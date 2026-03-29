const express = require("express");
const customerRouter = express.Router();
const customerController = require("../controller/Customer13.controller");

/**
 * @swagger
 * tags:
 *   name: Customer
 *   description: Mijozlar (Customer) tizimini boshqarish
 */


/**
 * @swagger
 * /customers/create:
 *   post:
 *     tags: [Customer]
 *     summary: Yangi mijoz yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - first_name
 *               - phone
 *               - hashed_password
 *             properties:
 *               first_name:
 *                 type: string
 *                 example: "Ali"
 *               last_name:
 *                 type: string
 *                 example: "Valiyev"
 *               phone:
 *                 type: string
 *                 example: "+998901234567"
 *               hashed_password:
 *                 type: string
 *                 example: "password123"
 *               email:
 *                 type: string
 *                 example: "ali@example.com"
 *               birth_date:
 *                 type: string
 *                 format: date
 *                 example: "1995-05-20"
 *               gender:
 *                 type: string
 *                 example: "Male"
 *               lang_id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Mijoz muvaffaqiyatli yaratildi
 *       400:
 *         description: Xato ma'lumot yuborilgan
 */
customerRouter.post("/create", customerController.create);


/**
 * @swagger
 * /customers/findAll:
 *   get:
 *     tags: [Customer]
 *     summary: Barcha mijozlarni olish
 *     responses:
 *       200:
 *         description: Mijozlar ro'yxati qaytarildi
 */
customerRouter.get("/findAll", customerController.findAll);


/**
 * @swagger
 * /customers/findOne/{id}:
 *   get:
 *     tags: [Customer]
 *     summary: ID orqali mijozni olish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Mijoz topildi
 *       404:
 *         description: Mijoz topilmadi
 */
customerRouter.get("/findOne/:id", customerController.findOne);


/**
 * @swagger
 * /customers/update/{id}:
 *   put:
 *     tags: [Customer]
 *     summary: Mijoz ma'lumotlarini yangilash
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *                 example: "Ali"
 *               last_name:
 *                 type: string
 *                 example: "Valiyev"
 *               phone:
 *                 type: string
 *                 example: "+998901234567"
 *               email:
 *                 type: string
 *                 example: "ali2@example.com"
 *     responses:
 *       200:
 *         description: Mijoz ma'lumotlari yangilandi
 *       404:
 *         description: Mijoz topilmadi
 */
customerRouter.put("/update/:id", customerController.update);


/**
 * @swagger
 * /customers/delete/{id}:
 *   delete:
 *     tags: [Customer]
 *     summary: Mijozni o'chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Mijoz muvaffaqiyatli o'chirildi
 *       404:
 *         description: Mijoz topilmadi
 */
customerRouter.delete("/delete/:id", customerController.delete);

module.exports = customerRouter;
