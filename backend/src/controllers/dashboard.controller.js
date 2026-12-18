const { getUserPortfolio } = require("../services/portfolio.service");

const getDashboard = async (req, res, next) => {
    try {
        const portfolio = await getUserPortfolio(req.user.id);
        return res.status(200).json({
            success: true,
            message: "Dashboard fetched successfully",
            data: {
                summary: portfolio.summary,
                allocation: portfolio.products.map(({ product_id, code, name, invested_amount, current_value, allocation_pct }) => ({
                    product_id,
                    code,
                    name,
                    invested_amount,
                    current_value,
                    allocation_pct,
                })),
            },
        });
    } catch (err) {
        next(err);
    }
};

module.exports = { getDashboard };
