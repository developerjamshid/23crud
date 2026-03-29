const express = require("express");
const venueRouter = express.Router();
const venueController = require("../controller/Venue6.controller");

/**
 * @swagger
 * tags:
 *   - name: Venue
 *     description: Tadbir o'tkaziladigan ob'ektlarni (Venue) boshqarish
 */


/**
 * @swagger
 * /venues/createVenue:
 *   post:
 *     tags: [Venue]
 *     summary: Yangi joy yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - address
 *               - location
 *               - site
 *               - phone
 *               - schema
 *               - region_id
 *               - district_id
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Humo Arena"
 *               address:
 *                 type: string
 *                 example: "Afrosiyob ko'chasi"
 *               location:
 *                 type: string
 *                 example: "41.3021, 69.2564"
 *               site:
 *                 type: string
 *                 example: "humoarena.uz"
 *               phone:
 *                 type: string
 *                 example: "+998711234567"
 *               schema:
 *                 type: string
 *                 example: "main_schema.png"
 *               region_id:
 *                 type: integer
 *                 example: 1
 *               district_id:
 *                 type: integer
 *                 example: 3
 *     responses:
 *       201:
 *         description: Joy yaratildi
 */
venueRouter.post("/createVenue", venueController.createVenue);


/**
 * @swagger
 * /venues/getVenues:
 *   get:
 *     tags: [Venue]
 *     summary: Barcha joylarni olish
 *     responses:
 *       200:
 *         description: Joylar ro'yxati
 */
venueRouter.get("/getVenues", venueController.getVenues);


/**
 * @swagger
 * /venues/getVenueById/{id}:
 *   get:
 *     tags: [Venue]
 *     summary: ID orqali joyni ko'rish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Topildi
 *       404:
 *         description: Topilmadi
 */
venueRouter.get("/getVenueById/:id", venueController.getVenueById);


/**
 * @swagger
 * /venues/updateVenue/{id}:
 *   put:
 *     tags: [Venue]
 *     summary: Joy ma'lumotlarini yangilash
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
 *               phone:
 *                 type: string
 *                 example: "+998711122334"
 *               site:
 *                 type: string
 *                 example: "newhumoarena.uz"
 *     responses:
 *       200:
 *         description: Yangilandi
 */
venueRouter.put("/updateVenue/:id", venueController.updateVenue);


/**
 * @swagger
 * /venues/deleteVenue/{id}:
 *   delete:
 *     tags: [Venue]
 *     summary: Joyni o'chirish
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
venueRouter.delete("/deleteVenue/:id", venueController.deleteVenue);


module.exports = venueRouter;
