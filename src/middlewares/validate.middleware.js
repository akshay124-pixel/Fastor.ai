const { ZodError } = require('zod');
const ApiError = require('../utils/apiError');

const validate = (schema) => {
  return async (req, res, next) => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errorMessage = error.errors.map((e) => e.message).join(', ');
        return next(new ApiError(400, errorMessage));
      }
      next(error);
    }
  };
};

module.exports = validate;
