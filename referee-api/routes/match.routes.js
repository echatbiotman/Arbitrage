const express = require('express');
const {
  createMatch,
  getAllMatches,
  getMatchById,
  updateMatch,
  deleteMatch
} = require('../controllers/match.controller');
const validateMiddleware = require('../middlewares/validate.middleware');
const Joi = require('joi');

const router = express.Router();

const matchSchema = Joi.object({
  date: Joi.date().iso().required(),
  stadium: Joi.string().required(),
  homeTeam: Joi.string().required(),
  awayTeam: Joi.string().required()
});

router.route('/')
  .get(getAllMatches)
  .post(validateMiddleware(matchSchema), createMatch);

router.route('/:id')
  .get(getMatchById)
  .put(validateMiddleware(matchSchema), updateMatch)
  .delete(deleteMatch);

module.exports = router;
