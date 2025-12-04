const { Router } = require("express");
const edu = Router();
const validateSchema = (schema)=>(req,res,next) =>{
 const validationResult = schema.validate(req.body)
 if(validationResult.error){
  return res.status(400).send(validationResult.error.details[0].message)
 }
 next()
}
const {
  validateRegisterEdu,
  validateUpdateEdu
} = require('../validation/eduValidation')
const { postEdu, getEdu, deleteEdu, getEduById, updateEdu, searchEdu} = require("../controllers/edu.controller");

/**
 * @swagger
 * /edu/postEdu:
 *   post:
 *     summary: Yangi o'quv markazini qo'shish
 *     tags: [Edu]
 *     description: Yangi o'quv markazi yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               city:
 *                 type: string
 *                 description: Shahar nomi
 *               street:
 *                 type: string
 *                 description: Ko'cha nomi
 *               center_name:
 *                 type: string
 *                 description: O'quv markazi nomi
 *               branch:
 *                 type: string
 *                 description: Filial nomi
 *               rating:
 *                 type: number
 *                 description: Markaz reytingi
 *     responses:
 *       '201':
 *         description: O'quv markazi muvaffaqiyatli yaratildi
 *       '400':
 *         description: Validatsiya xatosi
 *       '500':
 *         description: Ichki server xatosi
 */
edu.post("/postEdu", validateSchema(validateRegisterEdu), postEdu);

/**
 * @swagger
 * /edu:
 *   get:
 *     summary: Barcha o'quv markazlarini olish
 *     tags: [Edu]
 *     description: O'quv markazlarining to'liq ro'yxati
 *     responses:
 *       '200':
 *         description: Ma'lumotlar muvaffaqiyatli qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */
edu.get("/", getEdu);

/**
 * @swagger
 * /edu/deleteEdu/{id}:
 *   delete:
 *     summary: O'quv markazini o'chirish
 *     tags: [Edu]
 *     description: O'quv markazini ID orqali o'chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: O'quv markazini o'chirish uchun ID
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Markaz muvaffaqiyatli o'chirildi
 *       '404':
 *         description: Markaz topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
edu.delete("/deleteEdu/:id", deleteEdu);

/**
 * @swagger
 * /edu/getEduById/{id}:
 *   get:
 *     summary: O'quv markazini ID orqali olish
 *     tags: [Edu]
 *     description: Bitta o'quv markazi haqida ma'lumot olish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: O'quv markazi IDsi
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Ma'lumotlar muvaffaqiyatli qaytarildi
 *       '404':
 *         description: Markaz topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
edu.get("/getEduById/:id", getEduById);

/**
 * @swagger
 * /edu/updateEdu/{id}:
 *   put:
 *     summary: O'quv markazi ma'lumotlarini yangilash
 *     tags: [Edu]
 *     description: O'quv markazi ma'lumotlarini ID orqali yangilash
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Yangilanishi kerak bo'lgan o'quv markazi IDsi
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
 *               city:
 *                 type: string
 *               street:
 *                 type: string
 *               center_name:
 *                 type: string
 *               branch:
 *                 type: string
 *               rating:
 *                 type: string
 *     responses:
 *       '200':
 *         description: Markaz muvaffaqiyatli yangilandi
 *       '400':
 *         description: Validatsiya xatosi
 *       '404':
 *         description: Markaz topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
edu.put("/updateEdu/:id", validateSchema(validateUpdateEdu), updateEdu);

/**
 * @swagger
 * /edu/search:
 *   get:
 *     summary: O'quv markazlarini qidirish
 *     tags: [Edu]
 *     description: City, street, center_name bo'yicha qidirish
 *     parameters:
 *       - in: query
 *         name: city
 *         schema:
 *           type: string
 *         description: Shahar nomi
 *       - in: query
 *         name: street
 *         schema:
 *           type: string
 *         description: Ko'cha nomi
 *       - in: query
 *         name: center_name
 *         schema:
 *           type: string
 *         description: O'quv markazi nomi
 *     responses:
 *       '200':
 *         description: Qidiruv natijalari qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */
edu.get("/search", searchEdu);

 module.exports={edu}