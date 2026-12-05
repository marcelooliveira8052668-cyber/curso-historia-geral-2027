'use strict';

const TITULO_MESOPOTAMIA = 'A terra entre rios – A incrível história da Mesopotâmia';

// Cada marca é um trecho literal da narrativa do Plano de Aula de 2026.
const CENAS_MESOPOTAMIA = [
  {
    trecho: 'Narrativa: A terra entre rios',
    arquivo: 'imagens/mesopotamia-mapa.webp',
    legenda: 'Mapa da Mesopotâmia: os rios Tigre e Eufrates e as cidades antigas.',
    autor: 'Goran tek-en; versão em português de Renato de Carvalho Ferreira',
    fonte: 'https://commons.wikimedia.org/wiki/File:N-Mesopotamia_and_Syria_portuguese.svg',
    licenca: 'CC BY 3.0',
    licencaUrl: 'https://creativecommons.org/licenses/by/3.0/',
  },
  {
    trecho: 'Foi ali, entre esses rios',
    arquivo: 'imagens/mesopotamia-uruk.webp',
    legenda: 'Vestígios de Uruk, uma das primeiras cidades mesopotâmicas, em Warka, no Iraque.',
    autor: 'SAC Andy Holmes (RAF) · UK Ministry of Defence',
    fonte: 'https://commons.wikimedia.org/wiki/File:Uruk_Archaeological_site_at_Warka,_Iraq_MOD_45156521.jpg',
    licenca: 'Open Government Licence 1.0',
    licencaUrl: 'https://www.nationalarchives.gov.uk/doc/open-government-licence/version/1/',
  },
  {
    trecho: 'Imagine um lugar onde o solo é fértil',
    arquivo: 'imagens/mesopotamia-agricultura.webp',
    legenda: 'Fotografia atual do Eufrates e das áreas agrícolas ao longo de suas margens, no Iraque.',
    autor: 'NASA Johnson Space Center · Expedição 67',
    fonte: 'https://commons.wikimedia.org/wiki/File:ISS067-E-169869_-_View_of_Earth.jpg',
    licenca: 'Domínio público',
  },
  {
    ...LIVRO[3].imagens[1],
    trecho: 'O primeiro povo que se destacou ali foram os sumérios',
  },
  {
    ...LIVRO[1].imagens[0],
    trecho: 'templos enormes chamados zigurates',
    legenda: 'O Zigurate de Ur, no Iraque, com partes restauradas.',
  },
  {
    ...LIVRO[3].imagens[2],
    trecho: 'Depois vieram outros povos poderosos',
    legenda: 'Porta de Ishtar: monumento da Babilônia de época posterior à de Hamurábi, remontado em museu.',
  },
  {
    ...LIVRO[3].imagens[0],
    trecho: 'Um dos reis mais famosos foi Hamurábi',
  },
  {
    trecho: 'A vida na Mesopotâmia era cheia de novidades',
    arquivo: 'imagens/mesopotamia-venus.webp',
    legenda: 'Tabuleta de Vênus: cópia neoassíria de um registro mesopotâmico de observações do planeta.',
    autor: 'Fæ',
    fonte: 'https://commons.wikimedia.org/wiki/File:Venus_Tablet_of_Ammisaduqa.jpg',
    licenca: 'CC BY-SA 3.0',
    licencaUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
  {
    trecho: 'desenvolveram a matemática',
    arquivo: 'imagens/mesopotamia-matematica.webp',
    legenda: 'Plimpton 322: tabuleta babilônica com uma tabela de números.',
    autor: 'Fotógrafo não identificado',
    fonte: 'https://commons.wikimedia.org/wiki/File:Plimpton_322.jpg',
    licenca: 'Domínio público',
  },
  {
    ...LIVRO[1].imagens[0],
    trecho: 'Mesmo com guerras e mudanças',
    legenda: 'De volta a Ur: o zigurate é um dos vestígios do legado mesopotâmico.',
  },
];
