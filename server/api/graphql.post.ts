import { createError, defineEventHandler, readBody } from 'h3';

import { useRuntimeConfig } from '#imports';

export default defineEventHandler(async (event) => {
  const { strapiUrl, strapiApiToken } = useRuntimeConfig(event);
  const body = await readBody(event);

  try {
    return await $fetch(`${strapiUrl}/graphql`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${strapiApiToken}`,
      },
      body,
    });
  } catch (error) {
    if (error instanceof Error && 'statusCode' in error) {
      const fetchError = error as { statusCode: number; data?: unknown };
      throw createError({
        statusCode: fetchError.statusCode,
        statusMessage: 'Strapi GraphQL request failed',
        data: fetchError.data,
      });
    }
    throw error;
  }
});
