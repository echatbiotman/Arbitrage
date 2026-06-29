const express = require('express');
const {
  createAssignment,
  getAllAssignments,
  getAssignmentById,
  updateAssignment,
  deleteAssignment
} = require('../controllers/assignment.controller');
const validate = require('../middlewares/validate');
const Joi = require('joi');

const router = express.Router();

const assignmentSchema = Joi.object({
  refereeId: Joi.number().integer().required(),
  matchId: Joi.number().integer().required(),
  position: Joi.string().required()
});

router.route('/')
  .get(getAllAssignments)
  .post(validate(assignmentSchema), createAssignment);

router.route('/:id')
  .get(getAssignmentById)
  .put(validate(assignmentSchema), updateAssignment)
  .delete(deleteAssignment);

module.exports = router;
