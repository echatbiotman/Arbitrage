const { Arbitre, Affectation, Match } = require('../models');

exports.createArbitre = async (req, res, next) => {
  try {
    const arbitre = await Arbitre.create(req.body);
    res.status(201).json({ success: true, data: arbitre });
  } catch (error) {
    next(error);
  }
};

exports.getAllArbitres = async (req, res, next) => {
  try {
    const arbitres = await Arbitre.findAll();
    res.status(200).json({ success: true, count: arbitres.length, data: arbitres });
  } catch (error) {
    next(error);
  }
};

exports.getArbitreById = async (req, res, next) => {
  try {
    const arbitre = await Arbitre.findByPk(req.params.id, {
      include: [{
        model: Affectation,
        as: 'affectations',
        include: [{
          model: Match,
          as: 'match'
        }]
      }]
    });
    if (!arbitre) {
      return res.status(404).json({ success: false, error: 'Arbitre non trouvé' });
    }
    res.status(200).json({ success: true, data: arbitre });
  } catch (error) {
    next(error);
  }
};

exports.updateArbitre = async (req, res, next) => {
  try {
    const arbitre = await Arbitre.findByPk(req.params.id);
    if (!arbitre) {
      return res.status(404).json({ success: false, error: 'Arbitre non trouvé' });
    }
    await arbitre.update(req.body);
    res.status(200).json({ success: true, data: arbitre });
  } catch (error) {
    next(error);
  }
};

exports.deleteArbitre = async (req, res, next) => {
  try {
    const arbitre = await Arbitre.findByPk(req.params.id);
    if (!arbitre) {
      return res.status(404).json({ success: false, error: 'Arbitre non trouvé' });
    }
    await arbitre.destroy();
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};
