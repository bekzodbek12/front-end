const Joi = require("joi")
const validateRegisterEdu = Joi.object({
  city:Joi.string().required().trim().min(3).max(50),
  street:Joi.string(),
  center_name:Joi.string().required().min(2),
  branch:Joi.string(),
  rating:Joi.string().pattern(/^[0-5]$/)
})
const validateUpdateEdu = Joi.object({
  city:Joi.string().optional().trim().min(3).max(50),
  street:Joi.string().optional(),
  center_name:Joi.string().optional().min(2),
  branch:Joi.string().optional(),
  rating:Joi.string().optional().pattern(/^[0-5]$/)
})
module.exports={validateRegisterEdu, validateUpdateEdu}