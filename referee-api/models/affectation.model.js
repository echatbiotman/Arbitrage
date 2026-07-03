const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Affectation = sequelize.define('Affectation', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  arbitreId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'arbitres',
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE'
  },
  matchId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'matches',
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE'
  },
  position: {
    type: DataTypes.STRING,
    allowNull: false,
  }
}, {
  tableName: 'affectations',
  timestamps: true
});

module.exports = Affectation;
