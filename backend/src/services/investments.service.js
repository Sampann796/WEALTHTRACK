const sequelize = require("../config/db");
const Investments = require("../models/investments");
const Transactions = require("../models/Transactions");

const createInvestment = async (userId, investment_data) => {
    const {product_id,investment_name,invested_amount,current_value,investment_date,maturity_date,details,notes, remarks= "Initial investment"} = investment_data;

    return await sequelize.transaction(async (t) => {

    const investment = await Investments.create({
        userId,investmentProductId: product_id, investment_name,invested_amount,current_value,investment_date,maturity_date,details,notes
    }, {transaction : t});

    let transaction = null;

    if (Number(invested_amount) > 0){
        transaction = await Transactions.create({
        userId,investment_id: investment.id,transaction_type: "INVEST",amount: invested_amount,transaction_date: investment_date,remarks
    }, {transaction : t});
    }
    
    return { investment, transaction };
   });  
}; 

module.exports = {createInvestment};