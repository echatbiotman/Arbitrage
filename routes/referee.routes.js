const express = require('express');
const {
  createReferee,
  getAllReferees,
  getRefereeById,
  updateReferee,
  deleteReferee
} = require('../controllers/referee.controller');
const validate = require('../middlewares/validate');
const Joi = require('joi');

const router = express.Router();

const refereeSchema = Joi.object({
  firstName: Joi.string().required(),
  lastName: Joi.string().required(),
  nationality: Joi.string().required(),
  role: Joi.string().valid('Main', 'Assistant', 'VAR').required()
});

router.route('/')
  .get(getAllReferees)
  .post(validate(refereeSchema), createReferee);

router.route('/:id')
  .get(getRefereeById)
  .put(validate(refereeSchema), updateReferee)
  .delete(deleteReferee);

module.exports = router;
