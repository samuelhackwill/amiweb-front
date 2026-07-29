<script setup lang="ts">
import { useCollaborateurs } from '~/composables/useCollaborateurs';

const { collaborateurs, status, error } = useCollaborateurs();
</script>

<template>
  <div>
    <h1 class="mb-6 text-2xl font-semibold">Collaborateurs</h1>

    <p v-if="status === 'pending'">Chargement...</p>
    <p v-else-if="error">Erreur de chargement.</p>

    <ul v-else class="flex flex-col gap-3">
      <li
        v-for="collaborateur in collaborateurs"
        :key="collaborateur.documentId"
        class="rounded-lg border border-gray-200 px-4 py-3"
      >
        <p class="font-medium">{{ collaborateur.prenom }} {{ collaborateur.nom }}</p>
        <p class="text-sm text-gray-500">
          {{ collaborateur.type }}
        </p>
      </li>
    </ul>
  </div>
</template>
