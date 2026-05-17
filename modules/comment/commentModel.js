import { DataTypes } from 'sequelize';
import sequelize from '../../config/database.js';

const Comment = sequelize.define(
    'Comment',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'users',
                key: 'id'
            }
            
        },
        recipe_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'recipes',
                key: 'id'
            }
        },
        comment: {
            type: DataTypes.TEXT, 
            allowNull: false
        }
    },
    {
        tableName: 'comments'
    }
);

export default Comment;