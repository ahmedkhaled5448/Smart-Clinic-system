const Joi = require("joi");

const registerSchema = Joi.object({
    name: Joi.string().min(3).max(20).required().trim(),
    email: Joi.string().email().required(),
    password:Joi.string().min(6).required(),
    role:Joi.string().valid("admin", "doctor", "patient").required()

});

const loginSchema = Joi.object({
      email: Joi.string().email().required(),
        password: Joi.string().min(6).required()
});

module.exports = {
    registerSchema,
    loginSchema
};



 