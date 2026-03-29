const express = require("express");
const adminRouter = express.Router();
const adminController = require("../controller/Admin17.controller");

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Adminlarni boshqarish tizimi (CRUD)
 */


/**
 * @swagger
 * /admins/createAdmin:
 *   post:
 *     tags: [Admin]
 *     summary: Yangi admin yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - login
 *               - hashed_password
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Ali Valiyev"
 *               login:
 *                 type: string
 *                 example: "admin_ali"
 *               hashed_password:
 *                 type: string
 *                 example: "P@ssw0rd123"
 *               is_active:
 *                 type: boolean
 *                 example: true
 *               is_creator:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       201:
 *         description: Admin muvaffaqiyatli yaratildi
 *       400:
 *         description: Xato ma'lumot yuborildi
 */
adminRouter.post("/createAdmin", adminController.createAdmin);


/**
 * @swagger
 * /admins/getAdmins:
 *   get:
 *     tags: [Admin]
 *     summary: Barcha adminlarni olish (Get All)
 *     responses:
 *       200:
 *         description: Adminlar ro'yxati muvaffaqiyatli qaytarildi
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   name:
 *                     type: string
 *                     example: "Ali Valiyev"
 *                   login:
 *                     type: string
 *                     example: "admin_ali"
 *                   is_active:
 *                     type: boolean
 *                     example: true
 *                   is_creator:
 *                     type: boolean
 *                     example: false
 *                   createdAt:
 *                     type: string
 *                     format: date-time
 *                     example: "2024-05-20T10:00:00Z"
 *       500:
 *         description: Serverda xatolik yuz berdi
 */
 adminRouter.get("/getAdmins", adminController.getAdmins);


/**
 * @swagger
 * /admins/getAdminById/{id}:
 *   get:
 *     tags: [Admin]
 *     summary: ID orqali adminni topish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Admin ma'lumotlari topildi
 *       404:
 *         description: Admin topilmadi
 */
adminRouter.get("/getAdminById/:id", adminController.getAdminById);


/**
 * @swagger
 * /admins/updateAdmin/{id}:
 *   put:
 *     tags: [Admin]
 *     summary: Admin ma'lumotlarini yangilash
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
 *               name:
 *                 type: string
 *                 example: "Vali Aliyev"
 *               login:
 *                 type: string
 *                 example: "admin_vali"
 *               is_active:
 *                 type: boolean
 *                 example: true
 *               is_creator:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       200:
 *         description: Admin yangilandi
 *       404:
 *         description: Admin topilmadi
 */
adminRouter.put("/updateAdmin/:id", adminController.updateAdmin);


/**
 * @swagger
 * /admins/deleteAdmin/{id}:
 *   delete:
 *     tags: [Admin]
 *     summary: Adminni o'chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Admin muvaffaqiyatli o'chirildi
 *       404:
 *         description: Admin topilmadi
 */
adminRouter.delete("/deleteAdmin/:id", adminController.deleteAdmin);

module.exports = adminRouter;
