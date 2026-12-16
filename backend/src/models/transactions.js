const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const transactions = sequelize.define('transactions', {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
     userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    investment_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    transaction_type:{
        type:DataTypes.ENUM('INVEST','WITHDRAW'),
        allowNull: false
    },
    amount:{
        type:DataTypes.DECIMAL(15,2),
        allowNull:false,
        validate:{
            min:1
        }
    },
    transaction_date:{
        type :DataTypes.DATEONLY,
        allowNull: false
    },
    remarks:{
        type: DataTypes.STRING(500),
        allowNull: true
    }},
{
    timestamps: true
});

module.exports = transactions;