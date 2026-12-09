import { z } from 'zod';

export const versionSchema = z.number().int().nonnegative();
