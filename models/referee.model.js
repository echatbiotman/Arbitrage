const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Referee = sequelize.define('Referee', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  firstName: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true,
    },
  },
  lastName: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true,
    },
  },
  nationality: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.ENUM('Main', 'Assistant', 'VAR'),
    allowNull: false,
  },
}, {
  tableName: 'referees',
  timestamps: true,
  indexes: [
    {
      fields: ['nationality'],
      name: 'idx_referee_nationality'
    }
  ]
});

module.exports = Referee;
