const {Router} = require("express")
const house = Router()
const houseValidation = (schema) => (req,res,next)=>{
  const house = schema.validate(req.body)
  if(house.error){
   return res.status(400).send(house.error.details[0].message)
  }
  next()
}
const {
  postHouse,
  getHouse,
  updateHouse,
  deleteHouse,
  searchHouse,
  getById
} = require("../controllers/house.controller")

const {
postHouseValidation,updateHouseValidation
} =require("../validation/houseValidation")

/**
 * @swagger
 * tags:
 *   name: House
 *   description: House management API
 */
/**
 * @swagger
 * /house/postHouse:
 *   post:
 *     summary: Yangi uy qo'shish
 *     tags: [House]
 *     description: Yangi uy yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               region:
 *                 type: string
 *                 description: Viloyat nomi
 *               city:
 *                 type: string
 *                 description: Shahar nomi
 *               house_number:
 *                 type: number
 *                 description: Uy raqami
 *               street:
 *                 type: string
 *                 description: Ko'cha nomi
 *               family_members:
 *                 type: number
 *                 description: Oila a'zolari soni
 *               location:
 *                 type: string
 *                 description: Joylashuv
 *     responses:
 *       '201':
 *         description: Uy muvaffaqiyatli yaratildi
 *       '400':
 *         description: Validatsiya xatosi
 *       '500':
 *         description: Ichki server xatosi
 */
house.post("/postHouse", houseValidation(postHouseValidation), postHouse);

/**
 * @swagger
 * /house:
 *   get:
 *     summary: Barcha uylarni olish
 *     tags: [House]
 *     description: Barcha uylar ro'yxatini olish
 *     responses:
 *       '200':
 *         description: Uylar muvaffaqiyatli qaytarildi
 *       '500':
 *         description: Ichki server xatosi
 */
house.get("/", getHouse);

/**
 * @swagger
 * /house/updateHouse/{id}:
 *   put:
 *     summary: Uy ma'lumotlarini yangilash
 *     tags: [House]
 *     description: Uyni ID orqali yangilash
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Uyni yangilash uchun ID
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
 *               region:
 *                 type: string
 *               city:
 *                 type: string
 *               house_number:
 *                 type: number
 *               street:
 *                 type: string
 *               family_members:
 *                 type: number
 *               location:
 *                 type: string
 *     responses:
 *       '200':
 *         description: Uy muvaffaqiyatli yangilandi
 *       '400':
 *         description: Validatsiya xatosi
 *       '404':
 *         description: Uy topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
house.put("/updateHouse/:id", houseValidation(updateHouseValidation), updateHouse);

/**
 * @swagger
 * /house/deleteHouse/{id}:
 *   delete:
 *     summary: Uy o'chirish
 *     tags: [House]
 *     description: Uyni ID orqali o'chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: O'chiriladigan uy IDsi
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Uy muvaffaqiyatli o'chirildi
 *       '404':
 *         description: Uy topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
house.delete("/deleteHouse/:id", deleteHouse);

/**
 * @swagger
 * /house/search:
 *   get:
 *     summary: Uylarni qidirish
 *     tags: [House]
 *     description: Region, city, street bo'yicha uylarni qidirish
 *     parameters:
 *       - in: query
 *         name: region
 *         schema:
 *           type: string
 *         description: Region bo'yicha qidirish
 *       - in: query
 *         name: city
 *         schema:
 *           type: string
 *         description: Shahar bo'yicha qidirish
 *       - in: query
 *         name: street
 *         schema:
 *           type: string
 *         description: Ko'cha bo'yicha qidirish
 *     responses:
 *       '200':
 *         description: Qidiruv natijalari
 *       '500':
 *         description: Ichki server xatosi
 */
house.get("/search", searchHouse);

/**
 * @swagger
 * /house/getHouse/{id}:
 *   get:
 *     summary: Uyni ID orqali olish
 *     tags: [House]
 *     description: Bir dona uy haqida ma'lumot olish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Uy IDsi
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Uy ma'lumotlari qaytarildi
 *       '404':
 *         description: Uy topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
house.get("/getHouse/:id", getById);


module.exports = {house}