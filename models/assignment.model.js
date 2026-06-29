const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Assignment = sequelize.define('Assignment', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  refereeId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'referees',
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
    // e.g., 'Main Referee', 'Line 1', 'VAR'
  }
}, {
  tableName: 'assignments',
  timestamps: true
});

module.exports = Assignment;
