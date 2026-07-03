const { Match } = require('../models');

exports.createMatch = async (req, res, next) => {
  try {
    const match = await Match.create(req.body);
    res.status(201).json({ success: true, data: match });
  } catch (error) {
    next(error);
  }
};

exports.getAllMatches = async (req, res, next) => {
  try {
    const matches = await Match.findAll();
    res.status(200).json({ success: true, count: matches.length, data: matches });
  } catch (error) {
    next(error);
  }
};

exports.getMatchById = async (req, res, next) => {
  try {
    const match = await Match.findByPk(req.params.id);
    if (!match) {
      return res.status(404).json({ success: false, error: 'Match non trouvé' });
    }
    res.status(200).json({ success: true, data: match });
  } catch (error) {
    next(error);
  }
};

exports.updateMatch = async (req, res, next) => {
  try {
    const match = await Match.findByPk(req.params.id);
    if (!match) {
      return res.status(404).json({ success: false, error: 'Match non trouvé' });
    }
    await match.update(req.body);
    res.status(200).json({ success: true, data: match });
  } catch (error) {
    next(error);
  }
};

exports.deleteMatch = async (req, res, next) => {
  try {
    const match = await Match.findByPk(req.params.id);
    if (!match) {
      return res.status(404).json({ success: false, error: 'Match non trouvé' });
    }
    await match.destroy();
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};
