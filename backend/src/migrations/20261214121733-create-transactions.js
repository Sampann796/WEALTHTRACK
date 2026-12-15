
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {

        await queryInterface.createTable('transactions', {
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },

            userId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'users',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'RESTRICT'
            },

            investment_id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'investments',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },

            transaction_type: {
                type: Sequelize.ENUM('INVEST', 'WITHDRAW'),
                allowNull: false
            },

            amount: {
                type: Sequelize.DECIMAL(15, 2),
                allowNull: false
            },

            transaction_date: {
                type: Sequelize.DATEONLY,
                allowNull: false
            },

            remarks: {
                type: Sequelize.STRING(500),
                allowNull: true
            },

            createdAt: {
                type: Sequelize.DATE,
                allowNull: false
            },

            updatedAt: {
                type: Sequelize.DATE,
                allowNull: false
            }
        });
    },

    async down(queryInterface) {
        await queryInterface.dropTable('transactions');

        // PostgreSQL ENUM cleanup
        await queryInterface.sequelize.query(
            'DROP TYPE IF EXISTS "enum_transactions_transaction_type";'
        );
    }
};
