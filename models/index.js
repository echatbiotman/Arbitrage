const sequelize = require('../config/database');
const Referee = require('./referee.model');
const Match = require('./match.model');
const Assignment = require('./assignment.model');

// Define associations
Referee.hasMany(Assignment, { foreignKey: 'refereeId', as: 'assignments' });
Assignment.belongsTo(Referee, { foreignKey: 'refereeId', as: 'referee' });

Match.hasMany(Assignment, { foreignKey: 'matchId', as: 'assignments' });
Assignment.belongsTo(Match, { foreignKey: 'matchId', as: 'match' });

module.exports = {
  sequelize,
  Referee,
  Match,
  Assignment
};
