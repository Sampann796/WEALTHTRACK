const investment_products = require("../models/investment_products");

const allProductTypes = async () => {
    const products = await investment_products.findAll();
    return products;
};

module.exports = allProductTypes;
