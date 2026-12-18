const { getUserPortfolio } = require("../services/portfolio.service");

const getPortfolio = async (req, res, next) => {
    try {
        const result = await getUserPortfolio(req.user.id);
        return res.status(200).json({
            success: true,
            message: "Portfolio fetched successfully",
            data: result,
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    getPortfolio,
};
