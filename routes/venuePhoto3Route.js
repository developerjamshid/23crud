const express = require("express");
const venuePhotoRouter = express.Router();
const photoController = require("../controller/venuePhoto3.controller");

/**
 * @swagger
 * tags:
 *   - name: VenuePhoto
 *     description: O'tkazilish joyi rasmlarini boshqarish
 */


/**
 * @swagger
 * /venuePhotos/createVenuePhoto:
 *   post:
 *     tags: [VenuePhoto]
 *     summary: Joy uchun rasm manzili qo'shish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - venueId
 *               - url
 *             properties:
 *               venueId:
 *                 type: integer
 *                 example: 3
 *               url:
 *                 type: string
 *                 example: "https://example.com/photo.jpg"
 *                 
 *     responses:
 *       201:
 *         description: Yaratildi
 */
venuePhotoRouter.post("/createVenuePhoto", photoController.createVenuePhoto);


/**
 * @swagger
 * /venuePhotos/getAllPhotos:
 *   get:
 *     tags: [VenuePhoto]
 *     summary: Barcha rasmlar ro'yxatini olish
 *     responses:
 *       200:
 *         description: Muvaffaqiyatli
 */
venuePhotoRouter.get("/getAllPhotos", photoController.getAllPhotos);


/**
 * @swagger
 * /venuePhotos/getPhotosByVenueId/{id}:
 *   get:
 *     tags: [VenuePhoto]
 *     summary: Venue ID bo'yicha barcha rasmlarni olish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 3
 *     responses:
 *       200:
 *         description: Rasmlar ro'yxati
 */
venuePhotoRouter.get("/getPhotosByVenueId/:id", photoController.getPhotosByVenueId);


/**
 * @swagger
 * /venuePhotos/updatePhoto/{id}:
 *   put:
 *     tags: [VenuePhoto]
 *     summary: Rasm ma'lumotlarini yangilash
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
 *               venueId:
 *                 type: integer
 *                 example: 3
 *               url:
 *                 type: string
 *                 example: "https://example.com/photo_updated.jpg"
 *     responses:
 *       200:
 *         description: Muvaffaqiyatli yangilandi
 *       404:
 *         description: Rasm topilmadi
 */
venuePhotoRouter.put("/updatePhoto/:id", photoController.updatePhoto);


/**
 * @swagger
 * /venuePhotos/deletePhoto/{id}:
 *   delete:
 *     tags: [VenuePhoto]
 *     summary: Rasmni o'chirish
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
venuePhotoRouter.delete("/deletePhoto/:id", photoController.deletePhoto);


module.exports = venuePhotoRouter;
