import { defineType, defineField, defineArrayMember } from 'sanity';

const categorias = [
  { title: 'Assentos', value: 'assentos' },
  { title: 'Mesas', value: 'mesas' },
  { title: 'Mobiliário (cômodas, armários, escrivaninhas, biombos)', value: 'mobiliario' },
  { title: 'Luminárias de piso', value: 'luminarias' },
  { title: 'Abajures', value: 'abajures' },
  { title: 'Quadros', value: 'quadros' },
];

const foto = defineArrayMember({
  type: 'image',
  options: { hotspot: true },
  fields: [defineField({ name: 'alt', title: 'Descrição da foto (opcional)', type: 'string' })],
});

export const obra = defineType({
  name: 'obra',
  title: 'Obra',
  type: 'document',
  groups: [
    { name: 'principal', title: 'Principal', default: true },
    { name: 'ingles', title: 'Inglês' },
    { name: 'site', title: 'Exibição no site' },
  ],
  fields: [
    defineField({ name: 'tipo', title: 'Tipo', description: 'Ex.: Cadeira, Mesa, Abajur, Quadro', type: 'string', group: 'principal', validation: (r) => r.required() }),
    defineField({ name: 'nome', title: 'Nome da obra', description: 'Ex.: Sabino', type: 'string', group: 'principal', validation: (r) => r.required() }),
    defineField({
      name: 'slug', title: 'Endereço no site', type: 'slug', group: 'principal',
      description: 'Clique em "Generate" para criar a partir do tipo e nome.',
      options: { source: (doc: any) => `${doc.tipo ?? ''} ${doc.nome ?? ''}`, maxLength: 80 },
      validation: (r) => r.required(),
    }),
    defineField({ name: 'categoria', title: 'Categoria', type: 'string', group: 'principal', options: { list: categorias, layout: 'radio' }, validation: (r) => r.required() }),
    defineField({ name: 'colecao', title: 'Coleção (opcional)', description: 'Ex.: Libélulas, Mulheres Brasileiras', type: 'string', group: 'principal' }),
    defineField({
      name: 'fotos', title: 'Fotos', type: 'array', group: 'principal', of: [foto],
      description: 'A primeira foto é a capa. Arraste para reordenar. Use fotos originais, em boa resolução. Clique na foto e use "Crop/Hotspot" para marcar o ponto mais importante.',
      options: { layout: 'grid' },
    }),
    defineField({ name: 'historia', title: 'História / descrição', description: 'Separe os parágrafos com uma linha em branco.', type: 'text', rows: 10, group: 'principal' }),
    defineField({ name: 'medidas', title: 'Medidas', description: 'Ex.: 51 cm larg. x 51 cm prof. x 81 cm alt.', type: 'string', group: 'principal' }),
    defineField({ name: 'preco', title: 'Preço (R$)', description: 'Deixe vazio para mostrar "Preço sob consulta".', type: 'number', group: 'principal' }),
    defineField({
      name: 'situacao', title: 'Situação', type: 'string', group: 'principal', initialValue: 'disponivel',
      options: { list: [{ title: 'Disponível', value: 'disponivel' }, { title: 'Sob encomenda', value: 'encomenda' }, { title: 'Vendida', value: 'vendida' }], layout: 'radio', direction: 'horizontal' },
    }),
    defineField({ name: 'premios', title: 'Selos de prêmios', type: 'array', group: 'principal', of: [{ type: 'image' }], options: { layout: 'grid' } }),

    defineField({ name: 'nomeEn', title: 'Tipo e nome em inglês (opcional)', description: 'Ex.: Sabino Chair. Se vazio, usa o português.', type: 'string', group: 'ingles' }),
    defineField({ name: 'historiaEn', title: 'História em inglês', type: 'text', rows: 10, group: 'ingles' }),

    defineField({ name: 'publicada', title: 'Mostrar no site', type: 'boolean', initialValue: true, group: 'site' }),
    defineField({ name: 'destaque', title: 'Destaque na página inicial', type: 'boolean', initialValue: false, group: 'site' }),
    defineField({ name: 'ordem', title: 'Ordem no catálogo', description: 'Números menores aparecem primeiro.', type: 'number', group: 'site' }),
  ],
  orderings: [{ title: 'Ordem do catálogo', name: 'ordem', by: [{ field: 'ordem', direction: 'asc' }] }],
  preview: {
    select: { tipo: 'tipo', nome: 'nome', media: 'fotos.0', categoria: 'categoria', publicada: 'publicada', situacao: 'situacao' },
    prepare: ({ tipo, nome, media, categoria, publicada, situacao }) => ({
      title: `${tipo ?? ''} ${nome ?? ''}`.trim(),
      subtitle: [categorias.find((c) => c.value === categoria)?.title, situacao === 'vendida' ? 'vendida' : null, publicada === false ? 'OCULTA' : null].filter(Boolean).join(' · '),
      media,
    }),
  },
});

export const curso = defineType({
  name: 'curso',
  title: 'Curso',
  type: 'document',
  fields: [
    defineField({ name: 'nome', title: 'Nome', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', title: 'Endereço', type: 'slug', options: { source: 'nome' }, validation: (r) => r.required() }),
    defineField({ name: 'resumo', title: 'Resumo', type: 'text', rows: 4 }),
    defineField({ name: 'topicos', title: 'O que você aprende', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'cargaHoraria', title: 'Carga horária', description: 'Ex.: 2 sábados, 8h no total', type: 'string' }),
    defineField({ name: 'preco', title: 'Preço (R$)', type: 'number' }),
    defineField({ name: 'nomeEn', title: 'Nome em inglês', type: 'string' }),
    defineField({ name: 'resumoEn', title: 'Resumo em inglês', type: 'text', rows: 4 }),
    defineField({ name: 'topicosEn', title: 'O que você aprende (inglês)', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'ordem', title: 'Ordem', type: 'number' }),
  ],
});

export const turma = defineType({
  name: 'turma',
  title: 'Turma',
  type: 'document',
  fields: [
    defineField({ name: 'curso', title: 'Curso', type: 'reference', to: [{ type: 'curso' }], validation: (r) => r.required() }),
    defineField({ name: 'data', title: 'Data de início', type: 'date', validation: (r) => r.required() }),
    defineField({ name: 'horario', title: 'Dias e horário', description: 'Ex.: sábados, das 9h às 13h', type: 'string' }),
    defineField({ name: 'vagas', title: 'Vagas', type: 'number' }),
    defineField({
      name: 'linkPagamento', title: 'Link de pagamento (Mercado Pago)', type: 'url',
      description: 'Crie um "Link de pagamento" no Mercado Pago para esta turma e cole aqui.',
    }),
    defineField({ name: 'esgotada', title: 'Turma esgotada', type: 'boolean', initialValue: false }),
  ],
  preview: {
    select: { curso: 'curso.nome', data: 'data', esgotada: 'esgotada' },
    prepare: ({ curso, data, esgotada }) => ({ title: `${curso ?? 'Curso'} — ${data ?? ''}`, subtitle: esgotada ? 'Esgotada' : undefined }),
  },
});

/** Documento único com os contatos que aparecem no rodapé, na página Visite e nos botões de WhatsApp */
export const configuracoes = defineType({
  name: 'configuracoes',
  title: 'Configurações do site',
  type: 'document',
  fields: [
    defineField({
      name: 'whatsapp', title: 'WhatsApp',
      description: 'Com 55 e DDD, só números. Ex.: 5511993460952. Todos os botões "Tenho interesse" e "Inscrever-se" usam este número.',
      type: 'string',
      validation: (r) => r.required().regex(/^55\d{10,11}$/, { name: 'número com 55 e DDD' }),
    }),
    defineField({ name: 'email', title: 'E-mail', type: 'string', validation: (r) => r.required().email() }),
    defineField({
      name: 'endereco', title: 'Endereço', type: 'string',
      description: 'Separe as partes com " · ". Ex.: Rua Santa Bibiana, 162 · São Paulo · SP · 05627-030',
      validation: (r) => r.required().max(90),
    }),
    defineField({ name: 'horario', title: 'Horário de visita (opcional)', description: 'Ex.: Terça a sábado, das 10h às 18h, com hora marcada. Se vazio, não aparece.', type: 'string', validation: (r) => r.max(80) }),
    defineField({ name: 'horarioEn', title: 'Horário em inglês (opcional)', type: 'string', validation: (r) => r.max(80) }),
    defineField({ name: 'instagram', title: 'Link do Instagram', type: 'url' }),
    defineField({ name: 'calendly', title: 'Link da agenda (Calendly)', description: 'A agenda que aparece na página Visite.', type: 'url' }),
  ],
  preview: { prepare: () => ({ title: 'Configurações do site' }) },
});

export const schemaTypes = [configuracoes, obra, curso, turma];
