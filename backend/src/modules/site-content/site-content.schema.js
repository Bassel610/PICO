import { z } from 'zod';

export const SITE_CONTENT_SLUGS = ['footer', 'about', 'contact', 'privacy', 'terms', 'home-hero'];

export const slugParamSchema = {
  params: z.object({ slug: z.enum(SITE_CONTENT_SLUGS) }),
};

/**
 * Body shape is intentionally permissive because each slug owns its own
 * content shape (footer != about). Callers must JSON-stringify safely; we
 * cap recursion via JSON max size at express level. The Zod check rejects
 * non-object bodies up front.
 */
export const upsertContentSchema = {
  params: slugParamSchema.params,
  body: z
    .object({
      title: z.string().max(200).optional(),
      content: z.record(z.unknown()),
    })
    .strict(),
};
