const Joi = require('joi');

const transactionsSchema = Joi.object({
    transaction_type : Joi.string().valid('INVEST', 'WITHDRAW').required(),
    amount: Joi.number().precision(2).min(1).required().messages({'any.required' : 'invested_amount is required!'}),
    transaction_date: Joi.date().max('now').required().messages({'date.base': 'investment_date must be a valid date!','date.max': 'investment_date cannot be in the future!','any.required': 'investment_date is required!'}),
    remarks:  Joi.string()
});
module.exports = {transactionsSchema};