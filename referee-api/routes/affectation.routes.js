const express = require('express');
const {
  createAffectation,
  getAllAffectations,
  getAffectationById,
  updateAffectation,
  deleteAffectation
} = require('../controllers/affectation.controller');
const validateMiddleware = require('../middlewares/validate.middleware');
const Joi = require('joi');

const router = express.Router();

const affectationSchema = Joi.object({
  arbitreId: Joi.number().integer().required(),
  matchId: Joi.number().integer().required(),
  position: Joi.string().required()
});

router.route('/')
  .get(getAllAffectations)
  .post(validateMiddleware(affectationSchema), createAffectation);

router.route('/:id')
  .get(getAffectationById)
  .put(validateMiddleware(affectationSchema), updateAffectation)
  .delete(deleteAffectation);

module.exports = router;
