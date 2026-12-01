export type Lang = 'pt' | 'en';

// Valores de reserva. Quando o painel Sanity estiver ligado, os contatos vêm do
// documento "Configurações do site" (ver getConfig em src/lib/conteudo.ts).
export const WHATSAPP = '5511993460952';
export const EMAIL = 'contato@chicomargarita.com';
export const CALENDLY = 'https://calendly.com/ateliechicomargarita';
export const ENDERECO = 'Rua Santa Bibiana, 162 · São Paulo · SP · 05627-030';
export const INSTAGRAM = 'https://www.instagram.com/chicomargarita_/';

/** Rotas equivalentes nos dois idiomas */
export const rotas = {
  home: { pt: '/', en: '/en/' },
  pecas: { pt: '/pecas/', en: '/en/pieces/' },
  cursos: { pt: '/cursos/', en: '/en/courses/' },
  atelie: { pt: '/atelie/', en: '/en/atelier/' },
  visite: { pt: '/visite/', en: '/en/visit/' },
} as const;
export type Rota = keyof typeof rotas;

export const pecaUrl = (lang: Lang, slug: string) => `${rotas.pecas[lang]}${slug}/`;

export const categorias = {
  assentos: { pt: 'Assentos', en: 'Seating' },
  mesas: { pt: 'Mesas', en: 'Tables' },
  mobiliario: { pt: 'Mobiliário', en: 'Cabinetry' },
  luminarias: { pt: 'Luminárias de piso', en: 'Floor lamps' },
  abajures: { pt: 'Abajures', en: 'Table lamps' },
  quadros: { pt: 'Quadros', en: 'Wall art' },
} as const;
export type Categoria = keyof typeof categorias;

export const t = {
  pt: {
    nav: { pecas: 'Peças', cursos: 'Cursos', atelie: 'O Ateliê', visite: 'Visite' },
    tagline: 'Móveis, luminárias e quadros em madeira. Autorais, feitos à mão, em tiragens mínimas.',
    heroTitulo: ['A madeira', 'como obra de arte'],
    verPecas: 'Ver as peças',
    agendarVisita: 'Agendar visita',
    tenhoInteresse: 'Tenho interesse',
    consulte: 'Preço sob consulta',
    medidas: 'Medidas aproximadas',
    voltar: 'Todas as peças',
    todas: 'Todas',
    quadros: 'Quadros',
    inscrever: 'Inscrever-se',
    proximasTurmas: 'Próximas turmas',
    rodape: 'Ateliê Chico Margarita · Peças autorais em madeira · São Paulo, Brasil',
    whatsappPeca: (nome: string) => `Olá! Tenho interesse na peça ${nome}, que vi no site.`,
    whatsappCurso: (nome: string) => `Olá! Quero saber mais sobre o curso ${nome}.`,
  },
  en: {
    nav: { pecas: 'Works', cursos: 'Courses', atelie: 'The Atelier', visite: 'Visit' },
    tagline: 'Furniture, lamps and wall art in wood. Authorial, handmade, in minimal editions.',
    heroTitulo: ['Wood', 'as a work of art'],
    verPecas: 'View the works',
    agendarVisita: 'Book a visit',
    tenhoInteresse: 'Enquire',
    consulte: 'Price on request',
    medidas: 'Approximate dimensions',
    voltar: 'All works',
    todas: 'All',
    quadros: 'Wall art',
    inscrever: 'Enrol',
    proximasTurmas: 'Upcoming classes',
    rodape: 'Ateliê Chico Margarita · Authorial wooden pieces · São Paulo, Brazil',
    whatsappPeca: (nome: string) => `Hello! I'm interested in the piece ${nome}, which I saw on your website.`,
    whatsappCurso: (nome: string) => `Hello! I'd like to know more about the course ${nome}.`,
  },
};

export const whatsapp = (msg: string, numero: string = WHATSAPP) => `https://wa.me/${numero}?text=${encodeURIComponent(msg)}`;

/** 5511993460952 vira +55 11 99346-0952 */
export const formatTelefone = (numero: string) => {
  const m = numero.match(/^55(\d{2})(\d{4,5})(\d{4})$/);
  return m ? `+55 ${m[1]} ${m[2]}-${m[3]}` : `+${numero}`;
};

export const formatPreco = (valor: number | null, lang: Lang) =>
  valor == null
    ? t[lang].consulte
    : new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : 'en-US', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(valor);
