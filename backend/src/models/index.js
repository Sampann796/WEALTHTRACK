const users = require('./users');
const investments = require('./investments');
const investment_products = require('./investment_products');
const transactions = require('./transactions');

function associations() {
    users.hasMany(investments, { foreignKey: 'userId' });
    investments.belongsTo(users, { foreignKey: 'userId' });

    users.hasMany(transactions, { foreignKey: 'userId' });
    transactions.belongsTo(users, { foreignKey: 'userId' });

    investments.hasMany(transactions, { foreignKey: 'investment_id' });
    transactions.belongsTo(investments, { foreignKey: 'investment_id' });

    investment_products.hasMany(investments, { foreignKey: 'investmentProductId' });
    investments.belongsTo(investment_products, { foreignKey: 'investmentProductId' });
}

module.exports = associations;