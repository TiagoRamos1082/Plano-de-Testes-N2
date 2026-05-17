import { DataTypes } from 'sequelize';
import sequelize from '../../config/database.js';

const Favorite = sequelize.define(
    'Favorite',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        user_id: {
            type: DataTypes.INTEGER,
            unique: true,
            references: {
                model: 'users',
                key: 'id'
            }
        },
        recipe_id: {
            type: DataTypes.INTEGER,
            unique: true,
            references: {
                model: 'recipes',
                key: 'id'
            }
        }
    },
    {
        tableName: 'favorites'
    }
);

export default Favorite;