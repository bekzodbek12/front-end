const Joi = require("joi");

const validateRegisterCar = Joi.object({
  title: Joi.string().required(),
  model: Joi.string().required(),
  description: Joi.string().optional(),
  color: Joi.string().optional(),
  horsePower: Joi.number().optional(),
  carType:Joi.string().optional(),
  charging:Joi.string(),
  weight:Joi.string().optional(),
  gasoline:Joi.string().optional(),
  yearMachine:Joi.string().required(),
  price:Joi.number().required(),
});
const validateUpdateCar = Joi.object({
  title: Joi.string().optional(),
  model: Joi.string().optional(),
  description: Joi.string().optional(),
  color: Joi.string().optional(),
  horsePower: Joi.number().optional(),
  carType:Joi.string().optional(),
  charging:Joi.string(),
  weight:Joi.string().optional(),
  gasoline:Joi.string().optional(),
  yearMachine:Joi.string().optional(),
  price:Joi.number().optional(),
});
module.exports = {validateRegisterCar, validateUpdateCar}