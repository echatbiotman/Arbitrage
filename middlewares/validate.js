// A simple custom validation middleware example
// You could also use libraries like Joi or express-validator here.
const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
      const errorMessage = error.details.map((detail) => detail.message).join(', ');
      return res.status(400).json({ success: false, error: errorMessage });
    }
    next();
  };
};

module.exports = validate;
