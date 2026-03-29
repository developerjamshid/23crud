const express = require("express");
const humanRouter = express.Router();
const humanController = require("../controller/HumanCategory.controller");

/**
 * @swagger
 * tags:
 *   - name: HumanCategory
 *     description: Tadbir uchun inson toifalarini boshqarish
 */


/**
 * @swagger
 * /humans/createHumanCategory:
 *   post:
 *     tags: [HumanCategory]
 *     summary: Yangi kategoriya yaratish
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
 *                 example: "Talabalar"
 *               start_age:
 *                 type: integer
 *                 example: 18
 *               finish_age:
 *                 type: integer
 *                 example: 25
 *               gender:
 *                 type: string
 *                 example: "Male"
 *     responses:
 *       201:
 *         description: Yaratildi
 */
humanRouter.post("/createHumanCategory", humanController.createHumanCategory);


/**
 * @swagger
 * /humans/getHumanCategories:
 *   get:
 *     tags: [HumanCategory]
 *     summary: Barcha kategoriyalarni olish
 *     responses:
 *       200:
 *         description: Ro'yxat qaytarildi
 */
humanRouter.get("/getHumanCategories", humanController.getHumanCategories);


/**
 * @swagger
 * /humans/getHumanCategoryById/{id}:
 *   get:
 *     tags: [HumanCategory]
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
 *         description: Topildi
 *       404:
 *         description: Topilmadi
 */
humanRouter.get("/getHumanCategoryById/:id", humanController.getHumanCategoryById);


/**
 * @swagger
 * /humans/updateHumanCategory/{id}:
 *   put:
 *     tags: [HumanCategory]
 *     summary: Kategoriyani tahrirlash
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
 *                 example: "O'quvchilar"
 *               start_age:
 *                 type: integer
 *                 example: 7
 *               finish_age:
 *                 type: integer
 *                 example: 18
 *               gender:
 *                 type: string
 *                 example: "All"
 *     responses:
 *       200:
 *         description: Yangilandi
 */
humanRouter.put("/updateHumanCategory/:id", humanController.updateHumanCategory);


/**
 * @swagger
 * /humans/deleteHumanCategory/{id}:
 *   delete:
 *     tags: [HumanCategory]
 *     summary: Kategoriyani o'chirish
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
humanRouter.delete("/deleteHumanCategory/:id", humanController.deleteHumanCategory);

module.exports = humanRouter;
