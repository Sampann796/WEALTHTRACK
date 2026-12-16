const Joi = require("joi");

const registerSchema = Joi.object({
    name: Joi.string().trim().pattern(/^[a-zA-Z0-9 ]+$/).min(3).max(30).required().messages({
        'string.pattern.base': 'name must contain only letters, numbers, and spaces!',
        'any.required': 'name is required!'
    }),
    email: Joi.string().email({ tlds : {allow : false}}).required().messages({'any.required' : 'email is required!'}),
    mobile: Joi.string().pattern(/^[0-9]{10}$/).required().messages({'string.pattern.base': 'Mobile number must be 10 digits.','any.required' : 'mobile number is required!'}),
    password: Joi.string().min(8).required().messages({'any.required' : 'password is required!', 'string.min': 'password must be at least 8 characters'}),
});

const loginSchema = Joi.object({
    email: Joi.string().email({ tlds : {allow : false}}).required().messages({'any.required' : 'email is required!'}),
    password: Joi.string().min(8).required().messages({'any.required' : 'password is required!', 'string.min' :'password must be at least 8 characters' }),
});

module.exports = {registerSchema,loginSchema};