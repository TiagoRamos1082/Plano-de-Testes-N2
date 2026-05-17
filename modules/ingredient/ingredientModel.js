import { DataTypes } from 'sequelize';
import sequelize from '../../config/database.js';

const Ingredient = sequelize.define(
    'Ingredient',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        name: {
            type: DataTypes.STRING(255),
            allowNull: false,
            unique: true
        },
        
    }, {
        tableName: 'ingredients'
    }
);

export default Ingredient;