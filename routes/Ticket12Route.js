const express = require("express");
const ticketRouter = express.Router();
const ticketController = require("../controller/Ticket12.controller");

/**
 * @swagger
 * tags:
 *   - name: Ticket
 *     description: Chiptalarni (Ticket) boshqarish tizimi
 */


/**
 * @swagger
 * /tickets/createTicket:
 *   post:
 *     tags: [Ticket]
 *     summary: Yangi chipta yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - event_id
 *               - seat_id
 *               - price
 *               - service_fee
 *               - status_id
 *               - ticket_type
 *             properties:
 *               event_id:
 *                 type: integer
 *                 example: 1
 *               seat_id:
 *                 type: integer
 *                 example: 101
 *               price:
 *                 type: string
 *                 example: "50000.00"
 *               service_fee:
 *                 type: string
 *                 example: "5000.00"
 *               status_id:
 *                 type: integer
 *                 example: 1
 *               ticket_type:
 *                 type: string
 *                 example: "E-Ticket"
 *     responses:
 *       201:
 *         description: Chipta yaratildi
 */
ticketRouter.post("/createTicket", ticketController.createTicket);


/**
 * @swagger
 * /tickets/getTickets:
 *   get:
 *     tags: [Ticket]
 *     summary: Barcha chiptalarni olish
 *     responses:
 *       200:
 *         description: Chiptalar ro'yxati
 */
ticketRouter.get("/getTickets", ticketController.getTickets);


/**
 * @swagger
 * /tickets/getTicketById/{id}:
 *   get:
 *     tags: [Ticket]
 *     summary: ID orqali chiptani olish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Chipta topildi
 *       404:
 *         description: Chipta topilmadi
 */
ticketRouter.get("/getTicketById/:id", ticketController.getTicketById);


/**
 * @swagger
 * /tickets/updateTicket/{id}:
 *   put:
 *     tags: [Ticket]
 *     summary: Chipta ma'lumotlarini yangilash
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
 *               price:
 *                 type: string
 *                 example: "60000.00"
 *               status_id:
 *                 type: integer
 *                 example: 2
 *     responses:
 *       200:
 *         description: Yangilandi
 */
ticketRouter.put("/updateTicket/:id", ticketController.updateTicket);


/**
 * @swagger
 * /tickets/deleteTicket/{id}:
 *   delete:
 *     tags: [Ticket]
 *     summary: Chiptani o'chirish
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
ticketRouter.delete("/deleteTicket/:id", ticketController.deleteTicket);


module.exports = ticketRouter;
