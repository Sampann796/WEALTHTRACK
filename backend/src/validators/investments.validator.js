const Joi = require('joi');

const investmentsSchema = Joi.object({
    product_id: Joi.number().integer().required(),
    investment_name: Joi.string().alphanum().min(3).max(150).required().messages({'any.required' : 'name is required!'}),
    invested_amount: Joi.number().precision(2).required().messages({'any.required' : 'invested_amount is required!'}),
    current_value: Joi.number().precision(2).required().messages({'any.required' : 'current_value is required!'}),
    investment_date: Joi.date().max('now').required().messages({'date.base': 'investment_date must be a valid date!','date.max': 'investment_date cannot be in the future!','any.required': 'investment_date is required!'}),
    maturity_date: Joi.date().greater(Joi.ref('investment_date')).required().messages({'any.required': 'maturty_date is required!'}),
    details: Joi.alternatives().try(Joi.object(), Joi.array()),
    notes: Joi.string()
});

module.exports = {investmentsSchema};