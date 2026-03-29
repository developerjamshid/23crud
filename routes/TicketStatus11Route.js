const express = require("express");
const statusRouter = express.Router();
const statusController = require("../controller/TicketStatus11.controller");

/**
 * @swagger
 * tags:
 *   - name: TicketStatus
 *     description: Chipta holatlarini boshqarish (Sotuvda, Band, Sotilgan)
 */


/**
 * @swagger
 * /ticketStatuses/createStatus:
 *   post:
 *     tags: [TicketStatus]
 *     summary: Yangi chipta holatini yaratish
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
 *                 example: "Sotuvda"
 *     responses:
 *       201:
 *         description: Holat yaratildi
 */
statusRouter.post("/createStatus", statusController.createStatus);


/**
 * @swagger
 * /ticketStatuses/getStatuses:
 *   get:
 *     tags: [TicketStatus]
 *     summary: Barcha chipta holatlarini olish
 *     responses:
 *       200:
 *         description: Holatlar ro'yxati
 */
statusRouter.get("/getStatuses", statusController.getStatuses);


/**
 * @swagger
 * /ticketStatuses/getStatusById/{id}:
 *   get:
 *     tags: [TicketStatus]
 *     summary: ID orqali holatni ko'rish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Holat topildi
 */
statusRouter.get("/getStatusById/:id", statusController.getStatusById);


/**
 * @swagger
 * /ticketStatuses/updateStatus/{id}:
 *   put:
 *     tags: [TicketStatus]
 *     summary: Holatni tahrirlash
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
 *                 example: "Band qilingan"
 *     responses:
 *       200:
 *         description: Yangilandi
 */
statusRouter.put("/updateStatus/:id", statusController.updateStatus);


/**
 * @swagger
 * /ticketStatuses/deleteStatus/{id}:
 *   delete:
 *     tags: [TicketStatus]
 *     summary: Holatni o'chirish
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
statusRouter.delete("/deleteStatus/:id", statusController.deleteStatus);


module.exports = statusRouter;
