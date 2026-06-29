const { Referee, Assignment, Match } = require('../models');

exports.createReferee = async (req, res, next) => {
  try {
    const referee = await Referee.create(req.body);
    res.status(201).json({ success: true, data: referee });
  } catch (error) {
    next(error);
  }
};

exports.getAllReferees = async (req, res, next) => {
  try {
    const referees = await Referee.findAll();
    res.status(200).json({ success: true, count: referees.length, data: referees });
  } catch (error) {
    next(error);
  }
};

exports.getRefereeById = async (req, res, next) => {
  try {
    const referee = await Referee.findByPk(req.params.id, {
      include: [{
        model: Assignment,
        as: 'assignments',
        include: [{
          model: Match,
          as: 'match'
        }]
      }]
    });
    if (!referee) {
      return res.status(404).json({ success: false, error: 'Referee not found' });
    }
    res.status(200).json({ success: true, data: referee });
  } catch (error) {
    next(error);
  }
};

exports.updateReferee = async (req, res, next) => {
  try {
    const referee = await Referee.findByPk(req.params.id);
    if (!referee) {
      return res.status(404).json({ success: false, error: 'Referee not found' });
    }
    await referee.update(req.body);
    res.status(200).json({ success: true, data: referee });
  } catch (error) {
    next(error);
  }
};

exports.deleteReferee = async (req, res, next) => {
  try {
    const referee = await Referee.findByPk(req.params.id);
    if (!referee) {
      return res.status(404).json({ success: false, error: 'Referee not found' });
    }
    await referee.destroy();
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};
