import { DataTypes } from 'sequelize';
import sequelize from '../../config/database.js';

const RecipeCategory = sequelize.define(
    'RecipeCategory',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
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
        category_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'categories',
                key: 'id'
            }
        }
    },
    {
        tableName: 'recipesCategories'
    }
);

export default RecipeCategory;