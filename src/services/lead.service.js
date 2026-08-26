const { PrismaClient } = require('@prisma/client');
const ApiError = require('../utils/apiError');

const prisma = new PrismaClient();

const createLead = async ({ name, email, courseInterest }) => {
  const lead = await prisma.lead.create({
    data: {
      name,
      email,
      courseInterest,
      status: 'UNCLAIMED',
    },
  });

  return lead;
};

const getUnclaimedLeads = async () => {
  const leads = await prisma.lead.findMany({
    where: {
      status: 'UNCLAIMED',
      claimedById: null,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return leads;
};

const claimLead = async (leadId, employeeId) => {
  try {
    const lead = await prisma.lead.update({
      where: {
        id: leadId,
        status: 'UNCLAIMED',
        claimedById: null,
      },
      data: {
        status: 'CLAIMED',
        claimedById: employeeId,
        claimedAt: new Date(),
      },
      include: {
        claimedBy: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    return lead;
  } catch (error) {
    if (error.code === 'P2025') {
      const existingLead = await prisma.lead.findUnique({
        where: { id: leadId },
      });

      if (!existingLead) {
        throw new ApiError(404, 'Lead not found');
      }

      if (existingLead.status === 'CLAIMED' || existingLead.claimedById !== null) {
        throw new ApiError(409, 'Lead has already been claimed by another employee');
      }
    }
    throw error;
  }
};

const getMyLeads = async (employeeId) => {
  const leads = await prisma.lead.findMany({
    where: {
      claimedById: employeeId,
    },
    orderBy: {
      claimedAt: 'desc',
    },
  });

  return leads;
};

module.exports = {
  createLead,
  getUnclaimedLeads,
  claimLead,
  getMyLeads,
};
