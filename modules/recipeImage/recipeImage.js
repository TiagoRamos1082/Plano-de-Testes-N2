import { DataTypes } from 'sequelize';
import sequelize from '../../config/database.js';


const RecipeImage = sequelize.define(
    'RecipeImage',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        recipe_id: {
            type: DataTypes.INTEGER,
            references: {
                model: 'recipes',
                key: 'id'
            }
        },
        url: {
            type: DataTypes.STRING,
            allowNull: false
        }
    }, {
        tableName: 'recipesImages'
    }
);

export default RecipeImage;