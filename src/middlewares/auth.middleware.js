const { verifyToken } = require('../utils/jwt');
const ApiError = require('../utils/apiError');

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return next(new ApiError(401, 'Authorization header is required'));
    }

    if (!authHeader.startsWith('Bearer ')) {
      return next(new ApiError(401, 'Invalid authorization format. Use Bearer token'));
    }

    const token = authHeader.substring(7);

    if (!token) {
      return next(new ApiError(401, 'Token is required'));
    }

    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return next(new ApiError(401, 'Invalid token'));
    }
    if (error.name === 'TokenExpiredError') {
      return next(new ApiError(401, 'Token has expired'));
    }
    next(error);
  }
};

module.exports = authenticate;
