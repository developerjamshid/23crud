const express = require("express");
const typeRouter = express.Router();
const typeController = require("../controller/types1.controller");
 
/**
 * @swagger
 * tags:
 *   - name: Types
 *     description: Tadbir turlarini (Event Types) boshqarish
 */

/**
 * @swagger
 * /types/createType:
 *   post:
 *     tags: [Types]
 *     summary: Yangi tadbir turi yaratish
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
 *                 example: "Konsert"
 *     responses:
 *       201:
 *         description: Tur yaratildi
 */
typeRouter.post("/createType", typeController.createType);


/**
 * @swagger
 * /types/getTypes:
 *   get:
 *     tags: [Types]
 *     summary: Barcha tadbir turlarini olish
 *     responses:
 *       200:
 *         description: Turlar ro'yxati
 */
typeRouter.get("/getTypes", typeController.getTypes);


/**
 * @swagger
 * /types/getTypeById/{id}:
 *   get:
 *     tags: [Types]
 *     summary: ID orqali tadbir turini ko'rish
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
 */
typeRouter.get("/getTypeById/:id", typeController.getTypeById);


/**
 * @swagger
 * /types/updateType/{id}:
 *   put:
 *     tags: [Types]
 *     summary: Tadbir turini tahrirlash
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
 *                 example: "Festival"
 *     responses:
 *       200:
 *         description: Yangilandi
 */
typeRouter.put("/updateType/:id", typeController.updateType);


/**
 * @swagger
 * /types/deleteType/{id}:
 *   delete:
 *     tags: [Types]
 *     summary: Tadbir turini o'chirish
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
typeRouter.delete("/deleteType/:id", typeController.deleteType);


module.exports = typeRouter;
