const Joi = require('joi');

const investmentsSchema = Joi.object({
    product_id: Joi.number().integer().required(),
    investment_name: Joi.string().trim().pattern(/^[a-zA-Z0-9 ]+$/).min(3).max(150).required().messages({
        'string.pattern.base': 'investment_name must contain only letters, numbers, and spaces!',
        'any.required': 'name is required!'
    }),
    invested_amount: Joi.number().min(0).precision(2).required().messages({ 'any.required': 'invested_amount is required!' }),
    current_value: Joi.number().min(0).precision(2).required().messages({ 'any.required': 'current_value is required!' }),
    investment_date: Joi.date().max('now').required().messages({ 'date.base': 'investment_date must be a valid date!', 'date.max': 'investment_date cannot be in the future!', 'any.required': 'investment_date is required!' }),
    maturity_date: Joi.date().greater(Joi.ref('investment_date')).required().messages({ 'any.required': 'maturity_date is required!' }),
    details: Joi.alternatives().try(Joi.object(), Joi.array()),
    notes: Joi.string()
});

const getInvestmentsQuerySchema = Joi.object({
    productId: Joi.number().integer().positive().messages({
        'number.base': 'productId must be a valid integer',
        'number.integer': 'productId must be a valid integer',
        'number.positive': 'productId must be a positive integer'
    }),
    page: Joi.number().integer().min(1).default(1).messages({
        'number.base': 'page must be a valid integer',
        'number.integer': 'page must be a valid integer',
        'number.min': 'page must be at least 1'
    }),
    limit: Joi.number().integer().min(1).max(100).default(10).messages({
        'number.base': 'limit must be a valid integer',
        'number.integer': 'limit must be a valid integer',
        'number.min': 'limit must be at least 1',
        'number.max': 'limit cannot exceed 100'
    }),
    sort: Joi.string().valid(
        'investment_date_asc',
        'investment_date_desc',
        'invested_amount_asc',
        'invested_amount_desc'
    ).default('investment_date_desc').messages({
        'any.only': 'sort must be one of investment_date_asc, investment_date_desc, invested_amount_asc, invested_amount_desc'
    })
});

const investmentIdParamSchema = Joi.object({
    id: Joi.number().integer().positive().required().messages({
        'number.base': 'Investment ID must be a valid integer',
        'number.integer': 'Investment ID must be a valid integer',
        'number.positive': 'Investment ID must be a positive integer',
        'any.required': 'Investment ID is required'
    })
});

const updateInvestmentSchema = Joi.object({
    investment_name: Joi.string().trim().pattern(/^[a-zA-Z0-9 ]+$/).min(3).max(150).messages({
        'string.pattern.base': 'investment_name must contain only letters, numbers, and spaces!'
    }),
    invested_amount: Joi.number().min(0).precision(2).messages({
        'number.min': 'invested_amount cannot be negative'
    }),
    current_value: Joi.number().min(0).precision(2).messages({
        'number.min': 'current_value cannot be negative'
    }),
    investment_date: Joi.date().max('now').messages({
        'date.base': 'investment_date must be a valid date!',
        'date.max': 'investment_date cannot be in the future!'
    }),
    maturity_date: Joi.date().messages({
        'date.base': 'maturity_date must be a valid date!'
    }),
    details: Joi.alternatives().try(Joi.object(), Joi.array()).allow(null),
    notes: Joi.string().max(500).allow('', null)
}).min(1).messages({
    'object.min': 'At least one field must be provided for update'
});

module.exports = {
    investmentsSchema,
    getInvestmentsQuerySchema,
    investmentIdParamSchema,
    updateInvestmentSchema
};