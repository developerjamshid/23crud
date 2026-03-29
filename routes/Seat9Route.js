const express = require("express");
const seatRouter = express.Router();
const seatController = require("../controller/Seat9.controller");

/**
 * @swagger
 * tags:
 *   - name: Seat
 *     description: Tadbir o'tkaziladigan joydagi o'rindiqlarni boshqarish
 */


/**
 * @swagger
 * /seats/createSeat:
 *   post:
 *     tags: [Seat]
 *     summary: Yangi o'rindiq qo'shish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - sector
 *               - row_number
 *               - number
 *               - venue_id
 *               - seat_type_id
 *             properties:
 *               sector:
 *                 type: string
 *                 example: "A-Sektor"
 *               row_number:
 *                 type: string
 *                 example: "12"
 *               number:
 *                 type: string
 *                 example: "45"
 *               venue_id:
 *                 type: integer
 *                 example: 1
 *               seat_type_id:
 *                 type: integer
 *                 example: 2
 *               location_in_schema:
 *                 type: string
 *                 example: "x:10, y:25"
 *     responses:
 *       201:
 *         description: O'rindiq yaratildi
 */
seatRouter.post("/createSeat", seatController.createSeat);


/**
 * @swagger
 * /seats/getSeats:
 *   get:
 *     tags: [Seat]
 *     summary: Barcha o'rindiqlarni olish
 *     responses:
 *       200:
 *         description: O'rindiqlar ro'yxati
 */
seatRouter.get("/getSeats", seatController.getSeats);


/**
 * @swagger
 * /seats/getSeatById/{id}:
 *   get:
 *     tags: [Seat]
 *     summary: ID bo'yicha o'rindiqni olish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: O'rindiq topildi
 *       404:
 *         description: Topilmadi
 */
seatRouter.get("/getSeatById/:id", seatController.getSeatById);


/**
 * @swagger
 * /seats/updateSeat/{id}:
 *   put:
 *     tags: [Seat]
 *     summary: O'rindiq ma'lumotlarini yangilash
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
 *               sector:
 *                 type: string
 *                 example: "B-Sektor"
 *               row_number:
 *                 type: string
 *                 example: "15"
 *               number:
 *                 type: string
 *                 example: "10"
 *               venue_id:
 *                 type: integer
 *                 example: 3
 *               seat_type_id:
 *                 type: integer
 *                 example: 1
 *               location_in_schema:
 *                 type: string
 *                 example: "x:30, y:20"
 *     responses:
 *       200:
 *         description: Yangilandi
 */
seatRouter.put("/updateSeat/:id", seatController.updateSeat);


/**
 * @swagger
 * /seats/deleteSeat/{id}:
 *   delete:
 *     tags: [Seat]
 *     summary: O'rindiqni o'chirish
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
seatRouter.delete("/deleteSeat/:id", seatController.deleteSeat);


module.exports = seatRouter;
