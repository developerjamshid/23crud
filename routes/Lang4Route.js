const express = require("express");
const langRouter = express.Router();
const langController = require("../controller/Lang4.controller");

/**
 * @swagger
 * tags:
 *   - name: Language
 *     description: Tizimdagi tillarni boshqarish
 */


/**
 * @swagger
 * /langs/createLang:
 *   post:
 *     tags: [Language]
 *     summary: Yangi til qo'shish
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
 *                 example: "O'zbekcha"
 *     responses:
 *       201:
 *         description: Til yaratildi
 */
langRouter.post("/createLang/", langController.createLang);


/**
 * @swagger
 * /langs/getLangs:
 *   get:
 *     tags: [Language]
 *     summary: Barcha tillarni olish
 *     responses:
 *       200:
 *         description: Tillar ro'yxati
 */
langRouter.get("/getLangs/", langController.getLangs);


/**
 * @swagger
 * /langs/getLangById/{id}:
 *   get:
 *     tags: [Language]
 *     summary: ID orqali tilni ko'rish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Til topildi
 *       404:
 *         description: Til topilmadi
 */
langRouter.get("/getLangById/:id", langController.getLangById);


/**
 * @swagger
 * /langs/updateLang/{id}:
 *   put:
 *     tags: [Language]
 *     summary: Tilni yangilash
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
 *                 example: "Inglizcha"
 *     responses:
 *       200:
 *         description: Yangilandi
 */
langRouter.put("/updateLang/:id", langController.updateLang);


/**
 * @swagger
 * /langs/deleteLang/{id}:
 *   delete:
 *     tags: [Language]
 *     summary: Tilni o'chirish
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
langRouter.delete("/deleteLang/:id", langController.deleteLang);


module.exports = langRouter;
