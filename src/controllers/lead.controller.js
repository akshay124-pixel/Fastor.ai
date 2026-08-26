const leadService = require('../services/lead.service');

const createLead = async (req, res, next) => {
  try {
    const lead = await leadService.createLead(req.body);

    res.status(201).json({
      success: true,
      message: 'Lead created successfully',
      data: lead,
    });
  } catch (error) {
    next(error);
  }
};

const getUnclaimedLeads = async (req, res, next) => {
  try {
    const leads = await leadService.getUnclaimedLeads();

    res.status(200).json({
      success: true,
      message: 'Unclaimed leads fetched successfully',
      data: leads,
    });
  } catch (error) {
    next(error);
  }
};

const claimLead = async (req, res, next) => {
  try {
    const leadId = parseInt(req.params.id);
    const employeeId = req.user.id;

    const lead = await leadService.claimLead(leadId, employeeId);

    res.status(200).json({
      success: true,
      message: 'Lead claimed successfully',
      data: lead,
    });
  } catch (error) {
    next(error);
  }
};

const getMyLeads = async (req, res, next) => {
  try {
    const employeeId = req.user.id;
    const leads = await leadService.getMyLeads(employeeId);

    res.status(200).json({
      success: true,
      message: 'Your claimed leads fetched successfully',
      data: leads,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createLead,
  getUnclaimedLeads,
  claimLead,
  getMyLeads,
};
