const { Affectation, Arbitre, Match } = require('../models');

exports.createAffectation = async (req, res, next) => {
  try {
    const affectation = await Affectation.create(req.body);
    res.status(201).json({ success: true, data: affectation });
  } catch (error) {
    next(error);
  }
};

exports.getAllAffectations = async (req, res, next) => {
  try {
    const affectations = await Affectation.findAll({
      include: [
        { model: Arbitre, as: 'arbitre' },
        { model: Match, as: 'match' }
      ]
    });
    res.status(200).json({ success: true, count: affectations.length, data: affectations });
  } catch (error) {
    next(error);
  }
};

exports.getAffectationById = async (req, res, next) => {
  try {
    const affectation = await Affectation.findByPk(req.params.id, {
      include: [
        { model: Arbitre, as: 'arbitre' },
        { model: Match, as: 'match' }
      ]
    });
    if (!affectation) {
      return res.status(404).json({ success: false, error: 'Affectation non trouvée' });
    }
    res.status(200).json({ success: true, data: affectation });
  } catch (error) {
    next(error);
  }
};

exports.updateAffectation = async (req, res, next) => {
  try {
    const affectation = await Affectation.findByPk(req.params.id);
    if (!affectation) {
      return res.status(404).json({ success: false, error: 'Affectation non trouvée' });
    }
    await affectation.update(req.body);
    res.status(200).json({ success: true, data: affectation });
  } catch (error) {
    next(error);
  }
};

exports.deleteAffectation = async (req, res, next) => {
  try {
    const affectation = await Affectation.findByPk(req.params.id);
    if (!affectation) {
      return res.status(404).json({ success: false, error: 'Affectation non trouvée' });
    }
    await affectation.destroy();
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};
