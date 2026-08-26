const bcrypt = require('bcrypt');
const { PrismaClient } = require('@prisma/client');
const ApiError = require('../utils/apiError');
const { generateToken } = require('../utils/jwt');

const prisma = new PrismaClient();

const registerEmployee = async ({ name, email, password }) => {
  const hashedPassword = await bcrypt.hash(password, 10);

  const employee = await prisma.employee.create({
    data: {
      name,
      email,
      password: hashedPassword,
    },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  });

  return employee;
};

const loginEmployee = async ({ email, password }) => {
  const employee = await prisma.employee.findUnique({
    where: { email },
  });

  if (!employee) {
    throw new ApiError(401, 'Invalid credentials');
  }

  const isPasswordValid = await bcrypt.compare(password, employee.password);

  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid credentials');
  }

  const token = generateToken({
    id: employee.id,
    email: employee.email,
  });

  return {
    token,
    employee: {
      id: employee.id,
      name: employee.name,
      email: employee.email,
    },
  };
};

module.exports = {
  registerEmployee,
  loginEmployee,
};
