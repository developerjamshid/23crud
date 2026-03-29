const express = require("express");
const seatTypeRouter = express.Router();
const seatTypeController = require("../controller/SeatType10.controller");

/**
 * @swagger
 * tags:
 *   - name: SeatType
 *     description: O'rindiq turlarini boshqarish (VIP, Standart va h.k.)
 */


/**
 * @swagger
 * /seatTypes/createSeatType:
 *   post:
 *     tags: [SeatType]
 *     summary: Yangi o'rindiq turini yaratish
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
 *                 example: "VIP"
 *     responses:
 *       201:
 *         description: Yaratildi
 */
seatTypeRouter.post("/createSeatType", seatTypeController.createSeatType);


/**
 * @swagger
 * /seatTypes/getSeatTypes:
 *   get:
 *     tags: [SeatType]
 *     summary: Barcha o'rindiq turlarini olish
 *     responses:
 *       200:
 *         description: Ro'yxat qaytarildi
 */
seatTypeRouter.get("/getSeatTypes", seatTypeController.getSeatTypes);


/**
 * @swagger
 * /seatTypes/getSeatTypeById/{id}:
 *   get:
 *     tags: [SeatType]
 *     summary: ID orqali o'rindiq turini olish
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
seatTypeRouter.get("/getSeatTypeById/:id", seatTypeController.getSeatTypeById);


/**
 * @swagger
 * /seatTypes/updateSeatType/{id}:
 *   put:
 *     tags: [SeatType]
 *     summary: O'rindiq turini tahrirlash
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
 *                 example: "Lux"
 *     responses:
 *       200:
 *         description: Yangilandi
 */
seatTypeRouter.put("/updateSeatType/:id", seatTypeController.updateSeatType);


/**
 * @swagger
 * /seatTypes/deleteSeatType/{id}:
 *   delete:
 *     tags: [SeatType]
 *     summary: O'rindiq turini o'chirish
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
seatTypeRouter.delete("/deleteSeatType/:id", seatTypeController.deleteSeatType);


module.exports = seatTypeRouter;
