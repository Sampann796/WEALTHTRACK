const investment_products = require("../models/investment_products");

const allProductTypes = async () => {
    const products = await investment_products.findAll();

    if(!products.length === 0) {
        throw new Error("No product found!!");
    }
    return products;
};

module.exports = allProductTypes;
