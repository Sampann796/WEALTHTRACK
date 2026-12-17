const { createInvestment, getUserInvestments } = require("../services/investments.service");

const addInvestment = async (req, res, next) => {
    try {
        const result = await createInvestment(req.user.id, req.body);
        return res.status(201).json({
            success: true,
            message: "Investment created!!",
            data: result
        });
    } catch (err) {
        next(err);
    }
};

const getInvestments = async (req, res, next) => {
    try {
        const result = await getUserInvestments(req.user.id, req.validatedQuery);
        return res.status(200).json({
            success: true,
            message: "Investments fetched successfully",
            data: result
        });
    } catch (err) {
        next(err);
    }
};

module.exports = { addInvestment, getInvestments };