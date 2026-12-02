import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { ptBRLocale } from '@sanity/locale-pt-br';
import { schemaTypes } from './sanity/schemas';

export default defineConfig({
  name: 'atelie',
  title: 'Ateliê Chico Margarita',
  projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID || 'fetvmiyi',
  dataset: import.meta.env.PUBLIC_SANITY_DATASET || 'production',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list().title('Conteúdo').items([
          S.listItem().title('Configurações do site').id('configuracoes')
            .child(S.document().schemaType('configuracoes').documentId('configuracoes').title('Configurações do site')),
          S.divider(),
          S.documentTypeListItem('obra').title('Obras'),
          S.divider(),
          S.documentTypeListItem('curso').title('Cursos'),
          S.documentTypeListItem('turma').title('Turmas'),
        ]),
    }),
    ptBRLocale(),
  ],
  schema: {
    types: schemaTypes,
    // "Configurações do site" é um documento só: não aparece em "Criar novo"
    templates: (anteriores) => anteriores.filter((tpl) => tpl.schemaType !== 'configuracoes'),
  },
  document: {
    // e não pode ser duplicado nem apagado
    actions: (anteriores, { schemaType }) =>
      schemaType === 'configuracoes'
        ? anteriores.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : anteriores,
  },
});
