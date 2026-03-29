const express = require("express");
const bookingRouter = express.Router();
const bookingController = require("../controller/Booking22.controller");

/**
 * @swagger
 * tags:
 *   name: Booking
 *   description: Buyurtmalar va bandlovlarni boshqarish tizimi
 */

/**
 * @swagger
 * /bookings/createBooking:
 *   post:
 *     tags: [Booking]
 *     summary: Yangi buyurtma yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - cart_id
 *               - payment_method_id
 *               - delivery_method_id
 *               - status_id
 *             properties:
 *               cart_id:
 *                 type: integer
 *                 example: 1
 *               payment_method_id:
 *                 type: integer
 *                 example: 2
 *               delivery_method_id:
 *                 type: integer
 *                 example: 1
 *               discount_coupon_id:
 *                 type: integer
 *                 example: 10
 *               status_id:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Buyurtma muvaffaqiyatli yaratildi
 *       400:
 *         description: Xato ma'lumot yuborildi
 */
bookingRouter.post("/createBooking", bookingController.createBooking);

/**
 * @swagger
 * /bookings/getAllBookings:
 *   get:
 *     tags: [Booking]
 *     summary: Barcha buyurtmalarni olish
 *     responses:
 *       200:
 *         description: Buyurtmalar ro'yxati
 *       500:
 *         description: Server xatosi
 */
bookingRouter.get("/getAllBookings", bookingController.getAllBookings);

/**
 * @swagger
 * /bookings/getBookingById/{id}:
 *   get:
 *     tags: [Booking]
 *     summary: ID orqali buyurtmani topish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Buyurtma ma'lumotlari topildi
 *       404:
 *         description: Buyurtma topilmadi
 */
bookingRouter.get("/getBookingById/:id", bookingController.getBookingById);

/**
 * @swagger
 * /bookings/updateBooking/{id}:
 *   put:
 *     tags: [Booking]
 *     summary: Buyurtma ma'lumotlarini yangilash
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
 *               status_id:
 *                 type: integer
 *                 example: 2
 *               payment_method_id:
 *                 type: integer
 *                 example: 3
 *               delivery_method_id:
 *                 type: integer
 *                 example: 2
 *     responses:
 *       200:
 *         description: Buyurtma yangilandi
 *       404:
 *         description: Buyurtma topilmadi
 */
bookingRouter.put("/updateBooking/:id", bookingController.updateBooking);

/**
 * @swagger
 * /bookings/deleteBooking/{id}:
 *   delete:
 *     tags: [Booking]
 *     summary: Buyurtmani o'chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Buyurtma muvaffaqiyatli o'chirildi
 *       404:
 *         description: Buyurtma topilmadi
 */
bookingRouter.delete("/deleteBooking/:id", bookingController.deleteBooking);

module.exports = bookingRouter;
