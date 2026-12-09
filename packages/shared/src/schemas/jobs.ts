import { z } from 'zod';
import { ContactChannel } from '../constants/enums';

const FIRST_PAGE = 1;

export const jobListQuerySchema = z.object({
  page: z.coerce.number().int().min(FIRST_PAGE).default(FIRST_PAGE),
});
export type JobListQuery = z.infer<typeof jobListQuerySchema>;

export const jobIdParamSchema = z.object({ id: z.string().min(1) });
export type JobIdParam = z.infer<typeof jobIdParamSchema>;

const CONTACT_CHANNELS = Object.values(ContactChannel) as [ContactChannel, ...ContactChannel[]];

export const contactClickBodySchema = z.object({ channel: z.enum(CONTACT_CHANNELS) });
export type ContactClickBody = z.infer<typeof contactClickBodySchema>;
