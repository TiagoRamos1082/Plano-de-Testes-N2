import { DataTypes } from 'sequelize';
import sequelize from '../../config/database.js';

const Like = sequelize.define(
    'Likes',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            unique: true,
            references: {
                model: 'users',
                key: 'id'
            }
        },
        recipe_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            unique: true,
            references: {
                model: 'recipes',
                key: 'id'
            }
        }
    },
    {
        tableName: 'Likes',
    }
);

export default Like;