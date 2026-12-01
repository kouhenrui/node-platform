import { z } from 'zod';
export const envValidationSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),

  PORT: z.coerce.number().default(3000),

  API_PREFIX: z.string().default('api/v1'),

  CORS_ORIGINS: z.string().default('http://localhost:5173'),

  LOG_LEVEL: z.string().default('debug'),
});
