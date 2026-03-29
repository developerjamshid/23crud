const express = require("express");
const districtRouter = express.Router();
const districtController = require("../controller/District16.controller");

/**
 * @swagger
 * tags:
 *   - name: District
 *     description: Tumanlarni boshqarish tizimi
 */


/**
 * @swagger
 * /districts/api/:
 *   post:
 *     tags: [District]
 *     summary: Yangi tuman yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - Region_Id
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Chilonzor tumani"
 *               Region_Id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Tuman yaratildi
 */
districtRouter.post("/api/", districtController.createDistrict);


/**
 * @swagger
 * /districts/api/:
 *   get:
 *     tags: [District]
 *     summary: Barcha tumanlarni olish
 *     responses:
 *       200:
 *         description: Tumanlar ro'yxati
 */
districtRouter.get("/api/", districtController.getDistricts);


/**
 * @swagger
 * /districts/api/{id}:
 *   get:
 *     tags: [District]
 *     summary: ID orqali tumanni olish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Tuman topildi
 *       404:
 *         description: Tuman topilmadi
 */
districtRouter.get("/api/:id", districtController.getDistrictById);


/**
 * @swagger
 * /districts/api/{id}:
 *   put:
 *     tags: [District]
 *     summary: Tuman ma'lumotlarini yangilash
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
 *                 example: "Yunsobod tumani"
 *               Region_Id:
 *                 type: integer
 *                 example: 3
 *     responses:
 *       200:
 *         description: Yangilandi
 */
districtRouter.put("/api/:id", districtController.updateDistrict);


/**
 * @swagger
 * /districts/api/{id}:
 *   delete:
 *     tags: [District]
 *     summary: Tumanni o'chirish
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
districtRouter.delete("/api/:id", districtController.deleteDistrict);


module.exports = districtRouter;
