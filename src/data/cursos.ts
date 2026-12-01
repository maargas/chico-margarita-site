// ATENÇÃO: textos de cursos são um rascunho a partir da descrição do Chico.
// Carga horária, preço, datas e link de pagamento precisam ser confirmados (campos null).

export type Turma = { data: string; horario?: string | null; vagas?: number; linkPagamento: string | null };
export type Curso = {
  slug: string;
  nome: { pt: string; en: string };
  resumo: { pt: string; en: string };
  topicos: { pt: string[]; en: string[] };
  cargaHoraria: string | null;
  preco: number | null;
  turmas: Turma[];
};

export const cursos: Curso[] = [
  {
    slug: 'express',
    nome: { pt: 'Marchetaria Express', en: 'Express Marquetry' },
    resumo: {
      pt: 'Uma imersão rápida na marchetaria com corte a laser. Você sai do ateliê com sua primeira peça marchetada, feita com as próprias mãos.',
      en: 'A short immersion in laser-cut marquetry. You leave the atelier with your first marquetry piece, made with your own hands.',
    },
    topicos: {
      pt: ['Madeiras e lâminas: escolha, cor e veio', 'Do desenho ao corte a laser', 'Montagem e colagem', 'Acabamento natural'],
      en: ['Woods and veneers: choice, colour and grain', 'From drawing to laser cutting', 'Assembly and gluing', 'Natural finishing'],
    },
    cargaHoraria: null,
    preco: null,
    turmas: [],
  },
  {
    slug: 'completo',
    nome: { pt: 'Marchetaria Completo', en: 'Complete Marquetry' },
    resumo: {
      pt: 'A formação completa: além da técnica de bancada, você aprende a desenhar e preparar seus projetos no software de corte a laser, ganhando autonomia para criar suas próprias obras.',
      en: 'The full programme: beyond bench technique, you learn to design and prepare your projects in the laser-cutting software, gaining the autonomy to create your own works.',
    },
    topicos: {
      pt: ['Tudo do curso Express', 'Software: desenho vetorial e preparo de arquivos', 'Planejamento de cores e madeiras', 'Projeto autoral do aluno'],
      en: ['Everything in the Express course', 'Software: vector drawing and file preparation', 'Planning colours and woods', 'Student’s own project'],
    },
    cargaHoraria: null,
    preco: null,
    turmas: [],
  },
  {
    slug: 'incrustacao',
    nome: { pt: 'Incrustação', en: 'Inlay' },
    resumo: {
      pt: 'A técnica de embutir desenhos em madeira maciça: o encontro da marchetaria com a marcenaria, para aplicar arte diretamente em móveis e objetos.',
      en: 'The technique of setting designs into solid wood: where marquetry meets woodworking, bringing art directly onto furniture and objects.',
    },
    topicos: {
      pt: ['Preparação da peça base', 'Rebaixo e encaixe', 'Ajuste fino e acabamento'],
      en: ['Preparing the base piece', 'Routing and fitting', 'Fine adjustment and finishing'],
    },
    cargaHoraria: null,
    preco: null,
    turmas: [],
  },
];

export const mentoria = {
  nome: { pt: 'Mentoria de projetos', en: 'Project mentoring' },
  resumo: {
    pt: 'Acompanhamento individual para quem tem um projeto próprio — de uma peça marchetada a um móvel completo. Do desenho à execução, com a orientação do Chico.',
    en: 'One-to-one guidance for those with a project of their own — from a marquetry panel to a complete piece of furniture. From design to execution, guided by Chico.',
  },
};
