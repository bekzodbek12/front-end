const { Router } = require("express");
const car = Router()
const validateCar = (schema) => (req,res,next)=>{
  const reqInfo =schema.validate(req.body)
  if(reqInfo.error){
  return res.status(400).send(reqInfo.error.details[0].message)
  }
  next()
}
const { postCars, getCars, getCarById, updateCar, deleteCar, searchCar } = require("../controllers/car.controller");
const {validateRegisterCar,validateUpdateCar} = require("../validation/carValidation")
/** 
 * @swagger
 * /cars/postCar:
 *   post:
 *     summary: Yangi moshina kirgizish
 *     tags: [Cars]
 *     description: Yangi moshina yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 description: Moshina nomi
 *               model:
 *                 type: string
 *                 description: Moshina modeli
 *               description:
 *                 type: string
 *                 description: Moshina haqida ,malumot
 *               color:
 *                 type: string
 *                 description: Moshina rangi
 *               horsePower:
 *                 type: number
 *                 description: Moshinani ot kuchi
 *               carType:
 *                 type: string
 *                 description: Moshinani turi
 *               charging:
 *                 type: string
 *               weight:
 *                 type: string
 *                 description: Moshinani ogirligi
 *               gasoline:
 *                 type: string
 *                 description: Moshinani benzini
 *               yearMachine:
 *                 type: string
 *                 description: Moshinani yili
 *               price:
 *                 type: number
 *                 description: Moshinani narxi
 *     responses:
 *       '201':
 *         description: Foydalanuvchi muvaffaqiyatli ro'yxatdan o'tdi
 *       '400':
 *         description: Yomon so'rov, validatsiya xatosi
 *       '500':
 *         description: Ichki server xatosi
*/       
car.post("/postCar",validateCar(validateRegisterCar), postCars)
/**
 * @swagger
 * /cars/getCars:
 *   get:
 *     summary: Barcha Moshinalarni olish
 *     tags: [Cars]
 *     description: Barcha Moshinanlarni ro'yxatini olish
 *     responses:
 *       '200':
 *         description: Moshinalarnir ro'yxati muvaffaqiyatli qaytarildi
 *       '500':
 *         description: Ichki server xatosi
*/
car.get("/getCars", getCars)
/**
 * @swagger
 * /cars/getById/{id}:
 *   get:
 *     summary: Mohsinalarni ID bo'yicha olish
 *     tags: [Cars]
 *     description: Moshinanai ID bo'yicha olish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Moshinani olish uchun ID
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Moshina muvaffaqiyatli qaytarildi
 *       '404':
 *         description: Moshina topilmadi
 *       '500':
 *         description: Ichki server xatosi
 */
car.get("/getById/:id", getCarById)
/**
 * @swagger
 * /cars/updateCar/{id}:
 *   put:
 *     summary: Moshinani yangilash
 *     tags: [Cars]
 *     description: Moshinani ma'lumotlarini yangilash (masalan, title, model, color va boshqalar)
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Moshinani yangilash uchun ID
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
 *               title:
 *                 type: string
 *                 description: Moshina nomi
 *               model:
 *                 type: string
 *                 description: Moshina modeli
 *               description:
 *                 type: string
 *                 description: Moshina haqida ,malumot
 *               color:
 *                 type: string
 *                 description: Moshina rangi
 *               horsePower:
 *                 type: number
 *                 description: Moshinani ot kuchi
 *               carType:
 *                 type: string
 *                 description: Moshinani turi
 *               charging:
 *                 type: string
 *               weight:
 *                 type: string
 *                 description: Moshinani ogirligi
 *               gasoline:
 *                 type: string
 *                 description: Moshinani benzini
 *               yearMachine:
 *                 type: string
 *                 description: Moshinani yili
 *               price:
 *                 type: number
 *                 description: Moshinani narxi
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
car.put("/updateCar/:id",validateCar(validateUpdateCar),updateCar)
/**
 * @swagger
 * /cars/deleteCar/{id}:
 *   delete:
 *     summary: Delete a car by ID
 *     tags: [Cars]
 *     description: Delete a user with the provided ID
 *     parameters:
 *       - in: path
 *         name: id
 *         description: ID of the car to delete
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
car.delete("/deleteCar/:id", deleteCar)
/**
 * @swagger
 * /cars/searchCar:
 *   get:
 *     summury: Search the Car by id
 *     tags: [Cars]
 *     description: Search a car by name and so on
 *     parameters:
 *       - in: path
 *         name: query
 *         description: Query to delete 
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
car.get("/searchCar", searchCar)

module.exports={car}