const express = require("express");
const router = express.Router();
const venue_typesController = require("../controller/venueTypes2.controller");

/**
 * @swagger
 * tags:
 *   name: Venue Types 2
 *   description: Venue Types 2 management
 */

/**
 * @swagger
 * /venue_type/createVenueTypes:
 *   post:
 *     tags: [Venue Types 2]
 *     summary: Yangi venue type yaratish
 *     requestBody:
 *        required: true
 *        content:
 *          application/json:
 *            schema:
 *              type: object
 *              required:
 *                - venueID
 *                - typeID
 *              properties:
 *                venueID:
 *                  type: integer
 *                  example: 1
 *                typeID:
 *                  type: integer
 *                  example: 2
 *     responses:
 *       201:
 *         description: Venue type yaratildi
 *       400:
 *         description: Invalid input data
 *       500:
 *         description: Internal error
 */
router.post("/createVenueTypes", venue_typesController.createVenueTypes);


/**
 * @swagger
 * /venue_type/getVenueTypes:
 *   get:
 *     tags: [Venue Types 2]
 *     summary: Barcha venue typelar olish
 *     responses:
 *       200:
 *         description: Venue typelar royhati
 *       500:
 *         description: Internal error
 */
router.get("/getVenueTypes", venue_typesController.getVenueTypes);


/**
 * @swagger
 * /venue_type/getVenueTypeById/{id}:
 *   get:
 *     summary: Venue typelarni ID orqali olish
 *     tags: [Venue Types 2]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Topilgan Venue Type
 *       404:
 *         description: Venue type topilmadi
 */
router.get("/getVenueTypeById/:id", venue_typesController.getVenueTypeById);


/**
 * @swagger
 * /venue_type/updateVenueType/{id}:
 *   put:
 *     summary: Venue type yangilash
 *     tags: [Venue Types 2]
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
 *                venueID:
 *                  type: integer
 *                  example: 2
 *                typeID:
 *                  type: integer
 *                  example: 3
 *     responses:
 *       200:
 *         description: Venue type yangilandi
 *       400:
 *         description: Validatsiya xatosi
 */
router.put("/updateVenueType/:id", venue_typesController.updateVenueType);


/**
 * @swagger
 * /venue_type/deleteVenueType/{id}:
 *   delete:
 *     summary: Venue type o‘chirish
 *     tags: [Venue Types 2]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Venue type o‘chirildi
 *       404:
 *         description: Venue type topilmadi
 */
router.delete("/deleteVenueType/:id", venue_typesController.deleteVenueType);

module.exports = router;
