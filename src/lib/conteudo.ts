/**
 * Camada de dados do site.
 * Se o .env tiver PUBLIC_SANITY_PROJECT_ID, lê tudo do Sanity (painel em /admin).
 * Senão, usa os dados locais extraídos do site antigo (src/data).
 */
import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import { WHATSAPP, EMAIL, CALENDLY, ENDERECO, INSTAGRAM, type Categoria } from '../i18n';
import dadosLocais from '../data/pecas.json';
import { cursos as cursosLocais, type Curso } from '../data/cursos';

export type Peca = {
  slug: string;
  nome: string;
  tipo: string;
  nomeEn: string | null;
  categoria: Categoria;
  colecao: string | null;
  historia: string[];
  historiaEn: string[];
  medidas: string[];
  /** fotos em tamanho grande, na ordem */
  imagens: string[];
  /** capa recortada 4:5 (respeita o ponto de foco marcado no painel) */
  capa: string;
  premios: string[];
  preco: number | null;
  situacao: 'disponivel' | 'encomenda' | 'vendida';
  destaque: boolean;
};

const projectId = (import.meta.env.PUBLIC_SANITY_PROJECT_ID as string | undefined) || 'fetvmiyi';
export const usaSanity = Boolean(projectId);

const client = usaSanity
  ? createClient({ projectId, dataset: import.meta.env.PUBLIC_SANITY_DATASET || 'production', apiVersion: '2026-11-01', useCdn: false })
  : null;
const img = client ? createImageUrlBuilder(client) : null;

const paragrafos = (s?: string | null) => (s ?? '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
const titulo = (s: string) =>
  s.toLocaleLowerCase('pt-BR').replace(/(^|\s)(\p{L})(\p{L}*)/gu, (m, a, b, c) =>
    ['e', 'de', 'da', 'do'].includes(b + c) ? m : a + b.toLocaleUpperCase('pt-BR') + c);

export type Config = {
  /** só números, com 55 e DDD */
  whatsapp: string;
  email: string;
  endereco: string;
  /** endereço usado no link do mapa */
  enderecoMapa: string;
  horario: { pt: string | null; en: string | null };
  instagram: string;
  calendly: string;
};

let cacheConfig: Config | null = null;

/** Contatos do ateliê: do painel ("Configurações do site") ou, sem painel, os valores de src/i18n.ts */
export async function getConfig(): Promise<Config> {
  if (cacheConfig) return cacheConfig;
  const d: any = client ? (await client.fetch(`*[_id == "configuracoes"][0]`)) ?? {} : {};
  const endereco = d.endereco || ENDERECO;
  cacheConfig = {
    whatsapp: (d.whatsapp || WHATSAPP).replace(/\D/g, ''),
    email: d.email || EMAIL,
    endereco,
    enderecoMapa: endereco.replace(/\s·\s/g, ', '),
    horario: { pt: d.horario || null, en: d.horarioEn || d.horario || null },
    instagram: d.instagram || INSTAGRAM,
    calendly: d.calendly || CALENDLY,
  };
  return cacheConfig;
}

let cachePecas: Peca[] | null = null;

export async function getPecas(): Promise<Peca[]> {
  if (cachePecas) return cachePecas;
  if (client && img) {
    const docs: any[] = await client.fetch(`*[_type == "obra" && publicada != false && defined(slug.current) && count(fotos[defined(asset)]) > 0]
      | order(coalesce(ordem, 9999) asc, _createdAt desc)`);
    // ignora fotos sem arquivo (ex.: upload que falhou)
    for (const d of docs) {
      d.fotos = d.fotos.filter((f: any) => f?.asset);
      d.premios = (d.premios ?? []).filter((f: any) => f?.asset);
    }
    cachePecas = docs.map((d) => ({
      slug: d.slug.current,
      nome: d.nome,
      tipo: d.tipo,
      nomeEn: d.nomeEn ?? null,
      categoria: d.categoria,
      colecao: d.colecao ?? null,
      historia: paragrafos(d.historia),
      historiaEn: paragrafos(d.historiaEn),
      medidas: d.medidas ? [d.medidas] : [],
      imagens: d.fotos.map((f: any) => img.image(f).width(1800).fit('max').auto('format').quality(82).url()),
      capa: img.image(d.fotos[0]).width(900).height(1125).fit('crop').auto('format').quality(80).url(),
      premios: (d.premios ?? []).map((f: any) => img.image(f).height(240).auto('format').url()),
      preco: d.preco ?? null,
      situacao: d.situacao ?? 'disponivel',
      destaque: Boolean(d.destaque),
    }));
  } else {
    const destaquesLocais = ['comoda-olivia', 'luminaria-luiza', 'cadeira-sabino', 'mesa-de-jantar-mandalas', 'biombo-ginkgo', 'poltronas-abraco-1-2-e-3'];
    cachePecas = (dadosLocais.pecas as any[]).map((p) => ({
      ...p,
      nome: titulo(p.nome),
      nomeEn: null,
      colecao: null,
      historiaEn: [],
      capa: p.imagens[0],
      situacao: 'disponivel',
      destaque: destaquesLocais.includes(p.slug),
    }));
  }
  return cachePecas!;
}

/** Galeria de quadros do site antigo (só existe no modo local) */
export const quadrosLegado = usaSanity ? null : dadosLocais.quadros;

export async function getDestaques(): Promise<Peca[]> {
  const ps = await getPecas();
  const d = ps.filter((p) => p.destaque);
  return (d.length ? d : ps).slice(0, 6);
}

export async function getCursos(): Promise<Curso[]> {
  if (!client) return cursosLocais;
  const hoje = new Date().toISOString().slice(0, 10);
  const docs: any[] = await client.fetch(`*[_type == "curso"] | order(coalesce(ordem, 99) asc){
    ..., "turmas": *[_type == "turma" && references(^._id) && data >= $hoje && esgotada != true] | order(data asc)
  }`, { hoje });
  return docs.map((c) => ({
    slug: c.slug?.current ?? c._id,
    nome: { pt: c.nome, en: c.nomeEn || c.nome },
    resumo: { pt: c.resumo ?? '', en: c.resumoEn || c.resumo || '' },
    topicos: { pt: c.topicos ?? [], en: c.topicosEn?.length ? c.topicosEn : c.topicos ?? [] },
    cargaHoraria: c.cargaHoraria ?? null,
    preco: c.preco ?? null,
    turmas: (c.turmas ?? []).map((t: any) => ({ data: t.data, horario: t.horario ?? null, vagas: t.vagas, linkPagamento: t.linkPagamento ?? null })),
  }));
}

/** Foto de uma obra específica (com reserva, caso a obra tenha saído do catálogo) */
export async function foto(slug: string, i = 0): Promise<string> {
  const ps = await getPecas();
  const p = ps.find((x) => x.slug === slug && x.imagens.length > i) ?? ps.find((x) => x.imagens.length > i) ?? ps[0];
  return p?.imagens[Math.min(i, p.imagens.length - 1)] ?? '';
}
