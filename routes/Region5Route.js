const express = require("express");
const regionRouter = express.Router();
const regionController = require("../controller/Region5.controller");

/**
 * @swagger
 * tags:
 *   - name: Region
 *     description: Viloyatlarni boshqarish tizimi
 */


/**
 * @swagger
 * /regions/createRegion:
 *   post:
 *     tags: [Region]
 *     summary: Yangi viloyat yaratish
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
 *                 example: "Toshkent viloyati"
 *     responses:
 *       201:
 *         description: Viloyat muvaffaqiyatli yaratildi
 */
regionRouter.post("/createRegion", regionController.createRegion);


/**
 * @swagger
 * /regions/getRegions:
 *   get:
 *     tags: [Region]
 *     summary: Barcha viloyatlarni olish
 *     responses:
 *       200:
 *         description: Viloyatlar ro'yxati
 */
regionRouter.get("/getRegions", regionController.getRegions);


/**
 * @swagger
 * /regions/getRegionById/{id}:
 *   get:
 *     tags: [Region]
 *     summary: ID orqali viloyatni ko'rish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Viloyat topildi
 *       404:
 *         description: Topilmadi
 */
regionRouter.get("/getRegionById/:id", regionController.getRegionById);


/**
 * @swagger
 * /regions/updateRegion/{id}:
 *   put:
 *     tags: [Region]
 *     summary: Viloyat ma'lumotlarini yangilash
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
 *                 example: "Samarqand viloyati"
 *     responses:
 *       200:
 *         description: Muvaffaqiyatli yangilandi
 */
regionRouter.put("/updateRegion/:id", regionController.updateRegion);


/**
 * @swagger
 * /regions/deleteRegion/{id}:
 *   delete:
 *     tags: [Region]
 *     summary: Viloyatni o'chirish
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
regionRouter.delete("/deleteRegion/:id", regionController.deleteRegion);


module.exports = regionRouter;
