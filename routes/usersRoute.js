const { Router } = require("express");
const users = Router();
const validateSchema = (schema) => (req, res, next) => {
  const validationResult = schema.validate(req.body);
  if (validationResult.error) {
    return res.status(400).send(validationResult.error.details[0].message);
  }
  next();
};
const {
  registerValidationSchema,
  updateUserValidationsSchema,
} = require("../validation/usersValidation");
const {
  postRegister,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  postLogin,
} = require("../controllers/users.controller");
/**
 * @swagger
 * tags:
 *   - name: Users
 *     description: Foydalanuvchilarni boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /users/postRegister:
 *   post:
 *     summary: Yangi foydalanuvchi ro'yxatdan o'tkazish
 *     tags: [Users]
 *     description: Yangi foydalanuvchi yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 description: Foydalanuvchi yagona username
 *               password:
 *                 type: string
 *                 description: Foydalanuvchi uchun account paroli
 *               firstname:
 *                 type: string
 *                 description: Foydalanuvchi ismi
 *               lastname:
 *                 type: string
 *                 description: Foydalanuvchi familiyasi
 *               birthday:
 *                 type: string
 *                 description: Foydalanuvchi tug'ilgan sanasi (YYYY-MM-DD formatda)
 *               gender:
 *                 type: string
 *                 description: Foydalanuvchi jinsi
 *               address:
 *                 type: string
 *                 description: Foydalanuvchi manzili
 *               phone:
 *                 type: string
 *                 description: Foydalanuvchi telefon raqami
 *               car_id:
 *                 type: string
 *                 description: Avtomobil ma'lumot (objectId)
 *               house_id:
 *                 type: string
 *                 description: Foydalanuvchi uyi uchun ma'lumot
 *               edu_id:
 *                 type: string
 *                 description: Foydalanuvchi ta'lim ma'lumotlari (objectId)
 *     responses:
 *       '201':
 *         description: Foydalanuvchi muvaffaqiyatli ro'yxatdan o'tdi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '500':
 *         description: Ichki server xatosi
 */
users.post(
  "/postRegister",
  validateSchema(registerValidationSchema),
  postRegister
);
/**
 * @swagger
 * /users/login:
 *   post:
 *     summary: Foydalanuvchini tizimga kirishi
 *     tags: [Users]
 *     description: Foydalanuvchini username va parol orqali tizimga kirishini tekshirish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 description: Foydalanuvchining username yoki elektron pochta manzili
 *               password:
 *                 type: string
 *                 description: Foydalanuvchining paroli
 *     responses:
 *       '200':
 *         description: Foydalanuvchi muvaffaqiyatli tizimga kirdi
 *       '401':
 *         description: Noto'g'ri ma'lumotlar (username yoki parol xato)
 *       '500':
 *         description: Ichki server xatosi
 */

users.post("/login", postLogin);

/**
 * @swagger
 * /users/getUsers:
 *   get:
 *     summary: Barcha foydalanuvchilarni olish
 *     tags:
 *       - Users
 *     description: Barcha foydalanuvchilar ro'yxatini olish
 *     responses:
 *       '200':
 *         description: Foydalanuvchilar ro'yxati muvaffaqiyatli qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */
users.get("/getUsers", getUsers);

/**
 * @swagger
 * /users/getUserById/{id}:
 *   get:
 *     summary: Foydalanuvchini ID bo'yicha olish
 *     tags: [Users]
 *     description: Foydalanuvchini ID bo'yicha olish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Foydalanuvchini olish uchun ID
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Foydalanuvchi muvaffaqiyatli qaytarildi
 *       '404':
 *         description: Foydalanuvchi topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */

users.get("/getUserById/:id", getUserById);

/**
 * @swagger
 * /users/updateUserById/{id}:
 *   put:
 *     summary: Foydalanuvchini yangilash
 *     tags: [Users]
 *     description: Foydalanuvchi ma'lumotlarini yangilash (masalan, username, ism, telefon va boshqalar)
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Foydalanuvchini yangilash uchun ID
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 description: Yangi username
 *               firstname:
 *                 type: string
 *                 description: Yangi ism
 *               lastname:
 *                 type: string
 *                 description: Yangi familiya
 *               address:
 *                 type: string
 *                 description: Yangi manzil
 *               phone:
 *                 type: string
 *                 description: Yangi telefon raqami
 *               car_id:
 *                 type: string
 *                 description: Foydalanuvchining yangi avtomobili (ObjectId)
 *               house_id:
 *                 type: string
 *                 description: Foydalanuvchining yangi uyi (ObjectId)
 *               edu_id:
 *                 type: string
 *                 description: Foydalanuvchining yangi ta'lim ma'lumotlari (ObjectId)
 *     responses:
 *       '200':
 *         description: Foydalanuvchi muvaffaqiyatli yangilandi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '404':
 *         description: Foydalanuvchi topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
users.put(
  "/updateUserById/:id",
  validateSchema(updateUserValidationsSchema),
  updateUser
);
/**
 * @swagger
 * /users/deleteUserById/{id}:
 *   delete:
 *     summary: Delete a user by ID
 *     tags: [Users]
 *     description: Delete a user with the provided ID
 *     parameters:
 *       - in: path
 *         name: id
 *         description: ID of the user to delete
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: User deleted successfully
 *       '404':
 *         description: User not found
 *       '500':
 *         description: Internal server error
 */

users.delete("/deleteUserById/:id", deleteUser);
module.exports = { users };
