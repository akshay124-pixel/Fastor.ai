const express = require('express');
const leadController = require('../controllers/lead.controller');
const authenticate = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const { createLeadSchema, leadIdSchema } = require('../validators/lead.validator');

const router = express.Router();

router.post('/', validate(createLeadSchema), leadController.createLead);

router.get('/unclaimed', authenticate, leadController.getUnclaimedLeads);
router.get('/my-leads', authenticate, leadController.getMyLeads);

router.patch('/:id/claim', authenticate, validate(leadIdSchema), leadController.claimLead);

module.exports = router;
