
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {

        await queryInterface.createTable('investments', {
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

            investmentProductId: {
                type: Sequelize.INTEGER,
                allowNull: true,
                references: {
                    model: 'investment_products',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL'
            },

            investment_name: {
                type: Sequelize.STRING,
                allowNull: false
            },

            invested_amount: {
                type: Sequelize.DECIMAL(15, 2),
                allowNull: false
            },

            current_value: {
                type: Sequelize.DECIMAL(15, 2),
                allowNull: false
            },

            investment_date: {
                type: Sequelize.DATEONLY,
                allowNull: false
            },

            maturity_date: {
                type: Sequelize.DATEONLY,
                allowNull: false
            },

            details: {
                type: Sequelize.JSONB,
                allowNull: true
            },

            notes: {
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
            },

            deletedAt: {
                type: Sequelize.DATE,
                allowNull: true
            }
        });
    },

    async down(queryInterface) {
        await queryInterface.dropTable('investments');
    }
};