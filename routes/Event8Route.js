const express = require("express");
const eventRouter = express.Router();
const eventController = require("../controller/Event8.controller");

/**
 * @swagger
 * tags:
 *   - name: Event
 *     description: Tadbirlarni boshqarish tizimi
 */


/**
 * @swagger
 * /events/api/:
 *   post:
 *     tags: [Event]
 *     summary: Yangi tadbir yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - human_category_id
 *               - venue_id
 *               - lang_id
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Koncert yulduzi"
 *               photo:
 *                 type: string
 *                 example: "event.jpg"
 *               start_date:
 *                 type: string
 *                 format: date
 *                 example: "2026-03-01"
 *               start_time:
 *                 type: string
 *                 example: "18:00:00"
 *               finish_date:
 *                 type: string
 *                 format: date
 *                 example: "2026-03-01"
 *               finish_time:
 *                 type: string
 *                 example: "21:00:00"
 *               info:
 *                 type: string
 *                 example: "Batafsil ma'lumot bu yerda"
 *               event_type_id:
 *                 type: integer
 *                 example: 1
 *               human_category_id:
 *                 type: integer
 *                 example: 2
 *               venue_id:
 *                 type: integer
 *                 example: 3
 *               lang_id:
 *                 type: integer
 *                 example: 1
 *               release_date:
 *                 type: string
 *                 format: date
 *                 example: "2026-01-01"
 *     responses:
 *       201:
 *         description: Tadbir yaratildi
 */
eventRouter.post("/api/", eventController.createEvent);


/**
 * @swagger
 * /events/api/:
 *   get:
 *     tags: [Event]
 *     summary: Barcha tadbirlarni olish
 *     responses:
 *       200:
 *         description: Tadbirlar ro'yxati
 */
eventRouter.get("/api/", eventController.getEvents);


/**
 * @swagger
 * /events/api/{id}:
 *   get:
 *     tags: [Event]
 *     summary: ID orqali tadbirni olish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Tadbir topildi
 *       404:
 *         description: Topilmadi
 */
eventRouter.get("/api/:id", eventController.getEventById);


/**
 * @swagger
 * /events/api/{id}:
 *   put:
 *     tags: [Event]
 *     summary: Tadbir ma'lumotlarini yangilash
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
 *                 example: "Yangi Koncert"
 *               info:
 *                 type: string
 *                 example: "Yangilangan batafsil"
 *     responses:
 *       200:
 *         description: Yangilandi
 */
eventRouter.put("/api/:id", eventController.updateEvent);


/**
 * @swagger
 * /events/api/{id}:
 *   delete:
 *     tags: [Event]
 *     summary: Tadbirni o'chirish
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
eventRouter.delete("/api/:id", eventController.deleteEvent);


module.exports = eventRouter;
