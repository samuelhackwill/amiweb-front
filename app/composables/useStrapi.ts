import { useFetch } from '#app';
import type { TypedDocumentString } from '~/types/generated/graphql';

export function useStrapi<TResult, TVariables extends Record<string, unknown>>(
  document: TypedDocumentString<TResult, TVariables>,
  ...[variables]: TVariables extends Record<string, never> ? [] : [TVariables]
) {
  return useFetch('/api/graphql', {
    method: 'POST',
    body: { query: document.toString(), variables },
    transform: (response: { data: TResult }) => response.data,
  });
}
