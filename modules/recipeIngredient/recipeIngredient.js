import { DataTypes } from 'sequelize';
import sequelize from '../../config/database.js';

const RecipeIngredient = sequelize.define(
    'RecipeIngredient',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey:true,
            autoIncrement: true
        },
        recipe_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'recipes',
                key: 'id'
            }
        },
        ingredient_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'ingredients',
                key: 'id'
            }
        },
        amount: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    },
    {
        tableName: 'recipesIngredients'
    }
);

export default RecipeIngredient