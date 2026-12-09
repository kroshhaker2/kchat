import { z } from 'zod';

export const publicIdSchema = z.number().int().positive();
export const publicIdParamSchema = z.coerce.number().pipe(publicIdSchema);
