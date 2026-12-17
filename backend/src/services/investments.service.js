const sequelize = require("../config/db");
const Investments = require("../models/investments");
const Transactions = require("../models/transactions");
const InvestmentProducts = require("../models/investment_products");

const createInvestment = async (userId, investment_data) => {
    const { product_id, investment_name, invested_amount, current_value, investment_date, maturity_date, details, notes, remarks = "Initial investment" } = investment_data;

    const product = await InvestmentProducts.findByPk(product_id);
    if (!product) {
        const error = new Error("Investment product not found!");
        error.statusCode = 404;
        throw error;
    }

    return await sequelize.transaction(async (t) => {

        const investment = await Investments.create({
            userId, investmentProductId: product_id, investment_name, invested_amount, current_value, investment_date, maturity_date, details, notes
        }, { transaction: t });

        let transaction = null;

        if (Number(invested_amount) > 0) {
            transaction = await Transactions.create({
                userId, investment_id: investment.id, transaction_type: "INVEST", amount: invested_amount, transaction_date: investment_date, remarks
            }, { transaction: t });
        }

        return { investment, transaction };
    });
};

const SORT_OPTIONS = {
    investment_date_desc: [["investment_date", "DESC"], ["id", "DESC"]],
    investment_date_asc: [["investment_date", "ASC"], ["id", "ASC"]],
    invested_amount_desc: [["invested_amount", "DESC"], ["id", "DESC"]],
    invested_amount_asc: [["invested_amount", "ASC"], ["id", "ASC"]],
};

const toCents = (decimalValue) => {
    const str = String(decimalValue).trim();
    const isNegative = str.startsWith("-");
    const unsigned = isNegative ? str.slice(1) : str;
    const [whole = "0", frac = ""] = unsigned.split(".");
    const paddedFrac = (frac + "00").slice(0, 2);
    const cents = BigInt(whole || "0") * 100n + BigInt(paddedFrac);
    return isNegative ? -cents : cents;
};

const formatCents = (cents) => {
    const isNegative = cents < 0n;
    const abs = isNegative ? -cents : cents;
    const whole = abs / 100n;
    const frac = (abs % 100n).toString().padStart(2, "0");
    return `${isNegative ? "-" : ""}${whole}.${frac}`;
};

const calculateInvestmentMetrics = (investedAmount, currentValue) => {
    const investedCents = toCents(investedAmount);
    const currentCents = toCents(currentValue);
    const profitLossCents = currentCents - investedCents;
    const profit_loss = formatCents(profitLossCents);

    if (investedCents === 0n) {
        return { profit_loss, absolute_return_pct: 0 };
    }

    const numerator = profitLossCents * 10000n;
    const isNegative = numerator < 0n;
    const absNum = isNegative ? -numerator : numerator;
    const absDen = investedCents < 0n ? -investedCents : investedCents;
    // Round half-up in integer basis points to avoid IEEE-754 precision errors.
    const roundedBasisPoints = (absNum * 2n + absDen) / (2n * absDen);
    const signedBasisPoints = isNegative ? -roundedBasisPoints : roundedBasisPoints;

    return {
        profit_loss,
        absolute_return_pct: Number(signedBasisPoints) / 100,
    };
};

const getUserInvestments = async (userId, { productId, page = 1, limit = 10, sort = "investment_date_desc" } = {}) => {
    const where = { userId };
    if (productId !== undefined) {
        where.investmentProductId = productId;
    }

    const offset = (page - 1) * limit;
    const order = SORT_OPTIONS[sort] || SORT_OPTIONS.investment_date_desc;

    const { count, rows } = await Investments.findAndCountAll({
        where,
        include: [
            {
                model: InvestmentProducts,
                attributes: ["id", "code", "name"],
            },
        ],
        attributes: [
            "id",
            "userId",
            "investmentProductId",
            "investment_name",
            "invested_amount",
            "current_value",
            "investment_date",
            "maturity_date",
            "details",
            "notes",
            "createdAt",
            "updatedAt",
        ],
        order,
        limit,
        offset,
    });

    const investments = rows.map((record) => {
        const plain = record.get({ plain: true });
        const metrics = calculateInvestmentMetrics(plain.invested_amount, plain.current_value);
        return {
            ...plain,
            ...metrics,
        };
    });

    const totalPages = Math.ceil(count / limit);

    return {
        investments,
        pagination: {
            totalRecords: count,
            currentPage: page,
            totalPages,
            limit,
        },
    };
};

module.exports = { createInvestment, getUserInvestments };