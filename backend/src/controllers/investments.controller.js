const {createInvestment} = require("../services/investments.service");

const addInvestment = async (req,res,next) => {
    try{
        const result = await createInvestment(req.user.id, req.body);
        return res.status(201).json({
            success: true,
            message: "Investment created!!",
            data: result
        });
    }catch (err) {
        next(err);
    }
};

module.exports = addInvestment;