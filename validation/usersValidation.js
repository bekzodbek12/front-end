const Joi = require("joi");

const registerValidationSchema = Joi.object({
  username: Joi.string().required().trim().min(3).max(30),
  password: Joi.string()
    .required()
    .min(8)
    .max(30)
    .pattern(
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).{8,}$/
    ),
  firstname: Joi.string(),
  lastname: Joi.string(),
  birthday: Joi.string().optional(),
  gender: Joi.string().optional(),
  address: Joi.string(),
  phone: Joi.string().pattern(/^\+998\d{9}$/),
});

const updateUserValidationsSchema = Joi.object({
  username: Joi.string().required().trim().min(3).max(30).optional(),
  password: Joi.string()
    .required()
    .min(8)
    .max(30)
    .pattern(
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).{8,}$/
    )
    .optional(),
  firstname: Joi.string().optional(),
  lastname: Joi.string().optional(),
  birthday: Joi.string(),
  jinsi: Joi.string().optional(),
  address: Joi.string(),
  phone: Joi.string().pattern(/^\+998\d{9}$/),
});
module.exports = { registerValidationSchema, updateUserValidationsSchema };
