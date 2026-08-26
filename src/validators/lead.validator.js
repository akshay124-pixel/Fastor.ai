const { z } = require('zod');

const createLeadSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Invalid email format'),
    courseInterest: z.string().min(1, 'Course interest is required'),
  }),
});

const leadIdSchema = z.object({
  params: z.object({
    id: z.string().regex(/^\d+$/, 'Invalid lead ID').transform(Number),
  }),
});

module.exports = {
  createLeadSchema,
  leadIdSchema,
};
