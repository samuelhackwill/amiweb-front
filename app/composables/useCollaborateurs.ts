import { computed } from 'vue';

import { useStrapi } from '~/composables/useStrapi';
import { CollaborateursDocument } from '~/types/generated/graphql';
import { excludeNullable } from '~/utils/strapi';

export function useCollaborateurs() {
  const { data, ...rest } = useStrapi(CollaborateursDocument);

  const collaborateurs = computed(() => excludeNullable(data.value?.collaborateurs ?? []));

  return { collaborateurs, ...rest };
}
