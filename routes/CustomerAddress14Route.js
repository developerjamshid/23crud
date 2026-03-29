const express = require("express");
const addressRouter = express.Router();
const addressController = require("../controller/CustomerAddress14.controller");

/**
 * @swagger
 * tags:
 *   name: CustomerAddress
 *   description: Mijoz manzillarini boshqarish tizimi
 */

/**
 * @swagger
 * /customerAddressess/createAddress:
 *   post:
 *     tags: [CustomerAddress]
 *     summary: Yangi manzil yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - customer_id
 *             properties:
 *               customer_id:
 *                 type: integer
 *                 example: 1
 *               name:
 *                 type: string
 *                 example: "Uy manzili"
 *               country:
 *                 type: string
 *                 example: "O'zbekiston"
 *               Region_id:
 *                 type: integer
 *                 example: 10
 *               District_id:
 *                 type: integer
 *                 example: 5
 *               street:
 *                 type: string
 *                 example: "Mustaqillik ko'chasi"
 *               house:
 *                 type: string
 *                 example: "12A"
 *               flat:
 *                 type: string
 *                 example: "45"
 *               location:
 *                 type: string
 *                 example: "41.2995, 69.2401"
 *               post_index:
 *                 type: string
 *                 example: "100011"
 *               info:
 *                 type: string
 *                 example: "Dom orqasidagi kirish laylagi bor"
 *     responses:
 *       201:
 *         description: Manzil muvaffaqiyatli yaratildi
 */
addressRouter.post("/createAddress", addressController.createAddress);


/**
 * @swagger
 * /customerAddressess/getAllAddresses:
 *   get:
 *     tags: [CustomerAddress]
 *     summary: Barcha manzillarni olish
 *     responses:
 *       200:
 *         description: Manzillar ro'yxati
 */
addressRouter.get("/getAllAddresses", addressController.getAllAddresses);


/**
 * @swagger
 * /customerAddressess/getAddressById/{id}:
 *   get:
 *     tags: [CustomerAddress]
 *     summary: ID orqali manzilni ko'rish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Manzil ma'lumotlari
 *       404:
 *         description: Manzil topilmadi
 */
addressRouter.get("/getAddressById/:id", addressController.getAddressById);


/**
 * @swagger
 * /customerAddressess/updateAddress/{id}:
 *   put:
 *     tags: [CustomerAddress]
 *     summary: Manzilni tahrirlash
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
 *                 example: "Yangi uy manzili"
 *               street:
 *                 type: string
 *                 example: "Navoiy ko'chasi"
 *               info:
 *                 type: string
 *                 example: "Orqa tarafdan kiriladi"
 *     responses:
 *       200:
 *         description: Yangilandi
 *       404:
 *         description: Manzil topilmadi
 */
addressRouter.put("/updateAddress/:id", addressController.updateAddress);


/**
 * @swagger
 * /customerAddressess/deleteAddress/{id}:
 *   delete:
 *     tags: [CustomerAddress]
 *     summary: Manzilni o'chirish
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
 *       404:
 *         description: Manzil topilmadi
 */
addressRouter.delete("/deleteAddress/:id", addressController.deleteAddress);

module.exports = addressRouter;
