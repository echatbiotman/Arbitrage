const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Arbitre = sequelize.define('Arbitre', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  firstName: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { notEmpty: true },
  },
  lastName: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { notEmpty: true },
  },
  nationality: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM('Principal', 'Assistant', 'VAR'),
    allowNull: false,
  },
}, {
  tableName: 'arbitres',
  timestamps: true,
  indexes: [
    { fields: ['nationality'], name: 'idx_arbitre_nationalite' }
  ]
});

module.exports = Arbitre;
