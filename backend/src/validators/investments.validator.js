const Joi = require('joi');

const investmentsSchema = Joi.object({
    product_id: Joi.number().integer().required(),
    investment_name: Joi.string().trim().pattern(/^[a-zA-Z0-9 ]+$/).min(3).max(150).required().messages({
        'string.pattern.base': 'investment_name must contain only letters, numbers, and spaces!',
        'any.required': 'name is required!'
    }),
    invested_amount: Joi.number().min(0).precision(2).required().messages({'any.required' : 'invested_amount is required!'}),
    current_value: Joi.number().min(0).precision(2).required().messages({'any.required' : 'current_value is required!'}),
    investment_date: Joi.date().max('now').required().messages({'date.base': 'investment_date must be a valid date!','date.max': 'investment_date cannot be in the future!','any.required': 'investment_date is required!'}),
    maturity_date: Joi.date().greater(Joi.ref('investment_date')).required().messages({'any.required': 'maturity_date is required!'}),
    details: Joi.alternatives().try(Joi.object(), Joi.array()),
    notes: Joi.string()
});

module.exports = {investmentsSchema};