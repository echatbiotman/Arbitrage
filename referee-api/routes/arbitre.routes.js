const express = require('express');
const {
  createArbitre,
  getAllArbitres,
  getArbitreById,
  updateArbitre,
  deleteArbitre
} = require('../controllers/arbitre.controller');
const validateMiddleware = require('../middlewares/validate.middleware');
const Joi = require('joi');

const router = express.Router();

const arbitreSchema = Joi.object({
  firstName: Joi.string().required(),
  lastName: Joi.string().required(),
  nationality: Joi.string().required(),
  role: Joi.string().valid('Principal', 'Assistant', 'VAR').required()
});

router.route('/')
  .get(getAllArbitres)
  .post(validateMiddleware(arbitreSchema), createArbitre);

router.route('/:id')
  .get(getArbitreById)
  .put(validateMiddleware(arbitreSchema), updateArbitre)
  .delete(deleteArbitre);

module.exports = router;
