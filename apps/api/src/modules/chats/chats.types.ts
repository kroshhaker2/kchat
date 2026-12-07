import type z from "zod";

import type { chatSchema } from "./chats.schemas.js";

export type Chat = z.infer<typeof chatSchema>