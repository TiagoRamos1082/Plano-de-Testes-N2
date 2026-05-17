import { DataTypes } from 'sequelize';
import sequelize from '../../config/database.js';

const Recipe = sequelize.define(
    'Recipe',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        title: {
            type: DataTypes.STRING(150),
            allowNull: false,
        },
        description: {
            type: DataTypes.STRING,
            allowNull: false
        },
        preparation_method: {
            type: DataTypes.TEXT,
            allowNull: false
        }, 
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'users',
                key: 'id'
            }
        }, 

    }, {
        tableName: 'recipes',
        paranoid: true
    }
);

export default Recipe;