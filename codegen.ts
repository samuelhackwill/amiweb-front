/// <reference types="node" />
import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: process.env.NUXT_STRAPI_URL ? `${process.env.NUXT_STRAPI_URL}/graphql` : 'http://localhost:1337/graphql',
  documents: ['app/queries/**/*.graphql', 'app/queries/**/*.gql'],
  ignoreNoDocuments: true,
  generates: {
    'app/types/generated/': {
      preset: 'client',
      presetConfig: {
        fragmentMasking: false,
      },
      config: {
        useTypeImports: true,
        documentMode: 'string',
      },
    },
  },
};

export default config;
