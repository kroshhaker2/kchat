import { z } from 'zod';

export const versionSchema = z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);
