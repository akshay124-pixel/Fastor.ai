const authService = require('../services/auth.service');

const register = async (req, res, next) => {
  try {
    const employee = await authService.registerEmployee(req.body);

    res.status(201).json({
      success: true,
      message: 'Employee registered successfully',
      data: employee,
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const result = await authService.loginEmployee(req.body);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
};
