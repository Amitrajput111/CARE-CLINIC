const { z } = require('zod');

const doctorSchema = z.object({
  name: z.string().min(2),
  specialty: z.string().min(2),
  qualification: z.string().min(2),
  experienceYears: z.coerce.number().min(0),
  bio: z.string().min(10),
  about: z.string().optional(),
  languages: z.array(z.string()).optional(),
  image: z.string().url().optional(),
  consultationFee: z.coerce.number().min(0),
  opdRoom: z.string().optional(),
  isFeatured: z.boolean().optional(),
  isActive: z.boolean().optional(),
  availability: z.array(z.object({
    dayOfWeek: z.number().min(0).max(6),
    dayName: z.string(),
    startTime: z.string().optional(),
    endTime: z.string().optional(),
    slots: z.array(z.string())
  })).optional()
});

module.exports = { doctorSchema };
