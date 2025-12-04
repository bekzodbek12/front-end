const Joi = require("joi")

const postHouseValidation = Joi.object({
  region:Joi.string().required(),
  city:Joi.string().required(),
  house_number:Joi.number().required(),
  street:Joi.string().required(),
  family_members:Joi.number().required(),
  location:Joi.string().required(),
})
const updateHouseValidation = Joi.object({
  region:Joi.string().optional(),
  city:Joi.string().optional(),
  house_number:Joi.number().optional(),
  street:Joi.string().optional(),
  family_members:Joi.number().optional(),
  location:Joi.string().optional(),
})

module.exports = {postHouseValidation, updateHouseValidation}