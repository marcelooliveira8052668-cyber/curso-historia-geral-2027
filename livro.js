const ANOS = [6, 7, 8, 9];
const VOLUMES = {
  6: 'Sociedades antigas e mundos medievais',
  7: 'Mundos modernos e colonização',
  8: 'Revoluções, independências e Império',
  9: 'Guerras, direitos e República',
};

function anoDoCapitulo(u) {
  return Number(PERCURSO_FUNDAMENTAL[u.id][0].slice(2, 4));
}

function capaDoLivro() {
  return `<section class="bookcover">
    <div>
      <p class="bookkicker">Edição escolar · 2027</p>
      <h1>História<br>em Aula</h1>
      <p>História Geral e do Brasil em textos, imagens e documentos.</p>
      <p class="coverauthor">Texto-base de Marcelo Oliveira<br>Ensino Fundamental II e Ensino Médio</p>
      <div class="actions"><button class="primary" data-page="catalog">Abrir o sumário →</button>
      <button class="outline" data-page="enem">Revisar para o ENEM</button></div>
    </div>
    <div class="coverart" aria-hidden="true"><span>H</span><span>2027</span></div>
  </section>${stats()}
  <section class="panel"><h2>Escolha seu percurso</h2>
    <div class="volumes">${ANOS.map(ano => `<button class="outline" data-volume="${ano}"><strong>${ano}º ano</strong><span>${VOLUMES[ano]}</span></button>`).join('')}
    <button class="outline" data-volume="medio"><strong>Ensino Médio</strong><span>Investigação de fontes e argumentação histórica</span></button></div>
    <h3>Como estudar com este livro</h3>
  <ol><li>Comece por <strong>Em poucas palavras</strong> e pelo painel de imagens, ou vá direto ao texto histórico.</li>
    <li>Leia as legendas: observe o que a imagem mostra, quem a produziu e o que ficou de fora.</li>
    <li>Resolva a proposta do seu percurso, confira a síntese e use as quatro questões para revisar.</li></ol>
    <p><strong>Docentes:</strong> o plano de cada capítulo traz habilidades da BNCC, sequência didática e avaliação. Imprima um capítulo ou prepare um volume no sumário.</p>
  </section>`;
}

function sumarioDoLivro(docente) {
  view.innerHTML = `<section class="hero"><p class="bookkicker">História em Aula · 2027</p>
    <h1>${docente ? 'Manual do professor' : 'Sumário do livro'}</h1>
    <p>${docente ? 'Planos de aula, habilidades da BNCC e propostas de avaliação para as duas etapas.' : 'Selecione seu ano, use a busca ou explore os capítulos em sequência.'}</p></section>
    <section class="panel"><div class="filters no-print">
      <input id="search" placeholder="Pesquisar título ou conceito…" value="${esc(search)}" aria-label="Pesquisar título ou conceito">
      <select id="volume" aria-label="Filtrar por ano ou etapa"><option value="todos">Todos os percursos</option>
      ${ANOS.map(ano => `<option value="${ano}">${ano}º ano</option>`).join('')}
      <option value="medio">Ensino Médio</option></select>
      <select id="period" aria-label="Filtrar por período"><option value="todos">Todos os períodos</option>
      ${[...new Set(UNIDADES.map(u => u.period))].map(p => `<option>${esc(p)}</option>`).join('')}</select>
      <label class="checkline"><input type="checkbox" id="onlyFav" ${onlyFav ? 'checked' : ''}> Somente favoritos</label>
    </div><div class="tocstatus"><p id="count" class="muted" role="status"></p>
      ${docente ? '' : '<button class="outline no-print" id="printVolume" hidden>Imprimir / salvar volume em PDF</button>'}</div>
    <div id="assessmentVolumes"></div><div id="unitcards"></div></section>`;
  $('#volume').value = volume;
  $('#period').value = period;
  $('#search').oninput = e => { search = e.target.value; refresh(); };
  $('#volume').onchange = e => { volume = e.target.value; refresh(); };
  $('#period').onchange = e => { period = e.target.value; refresh(); };
  $('#onlyFav').onchange = e => { onlyFav = e.target.checked; refresh(); };
  refresh();
}

function atualizarSumario() {
  const list = filtered().filter(u => !ANOS.includes(Number(volume)) || anoDoCapitulo(u) === Number(volume));
  const section = (etapa, title) => `<section class="tocsection">
    <h2>${esc(title)}</h2>${linksDoVolume(etapa, page==='teacher')}
    ${BIMESTRES[etapa].map((ids,bimestre) => {
      const chapters = ids.map(id=>list.find(u=>u.id===id)).filter(Boolean);
      if(!chapters.length)return '';
      return `<h3>${bimestre+1}º bimestre</h3><ol class="toclist">${chapters.map(u => `<li>
      <button class="tocopen" data-open="${u.id}"><span class="tocnumber">${String(u.id).padStart(2, '0')}</span>
      <span><strong>${esc(u.title)}</strong><small>Texto p. ${paginaTexto(etapa,u.id)} · Oficina p. ${paginaTexto(etapa,u.id)+1} · Exercícios p. ${paginaTexto(etapa,u.id)+2}${page==='teacher'?` · Prova p. ${paginaProva(etapa,u.id)} do caderno`:` · ${status(u)}`}</small></span><span aria-hidden="true">→</span></button>
      <button class="outline favbtn" data-fav="${u.id}" aria-pressed="${favorites.includes(u.id)}" aria-label="Favorito: ${esc(u.title)}">${favorites.includes(u.id) ? '★' : '☆'}</button>
    </li>`).join('')}</ol>`;
    }).join('')}</section>`;
  $('#unitcards').innerHTML = !list.length ? '<p class="empty">Nenhum capítulo encontrado. Experimente outro filtro.</p>' :
    volume === 'medio' ? section('medio','Ensino Médio · todos os capítulos') :
      ANOS.filter(ano=>list.some(u=>anoDoCapitulo(u)===ano)).map(ano => section(ano,`${ano}º ano · ${VOLUMES[ano]}`)).join('');
  $('#count').textContent = `${list.length} ${list.length === 1 ? 'capítulo encontrado' : 'capítulos encontrados'}`;
  $('#assessmentVolumes').innerHTML = page==='teacher'
    ? (volume==='todos' ? [...ANOS,'medio'] : [volume]).map(controlesProvas).join('') : '';
  const printButton = $('#printVolume');
  if (printButton) {
    printButton.hidden = volume === 'todos';
    printButton.onclick = () => imprimirVolume(printButton, volume);
  }
}

function linksDoVolume(etapa, docente) {
  const slug = etapa === 'medio' ? 'ensino-medio' : `${etapa}-ano`;
  return `<p class="volume-download no-print"><a href="pdf/historia-em-aula-2027-${slug}.pdf">Baixar livro do estudante em PDF</a>
    ${docente ? ` · <a href="pdf/provas-2027-${slug}.pdf">Baixar caderno de provas sem gabarito</a>` : ''}</p>`;
}

function habilidadesDoCapitulo(u) {
  const [codigo, objetivo] = PERCURSO_FUNDAMENTAL[u.id];
  const { medio } = LIVRO[u.id];
  return `<div class="curriculumgrid">
    <article><h3>Fundamental II · ${anoDoCapitulo(u)}º ano</h3>
    <p><strong>${codigo}</strong> · ${esc(objetivo)}.</p>
    <a href="${BNCC_OFICIAL.fundamental}">Consultar a BNCC do Ensino Fundamental</a></article>
    <article><h3>Ensino Médio · Ciências Humanas e Sociais Aplicadas</h3>
    <p><strong>EM13CHS101</strong> · Analisar e comparar fontes em diferentes linguagens.</p>
    <p><strong>EM13CHS${medio}</strong> · ${esc(PERCURSO_MEDIO[medio][0])}.</p>
    <a href="${BNCC_OFICIAL.medio}">Consultar a BNCC do Ensino Médio</a></article>
  </div>`;
}

function imagensDoCapitulo(u, quantidade = 3) {
  return LIVRO[u.id].imagens.slice(0,quantidade).map((image, index) => {
    const license = image.licencaUrl ? `<a href="${esc(image.licencaUrl)}">${esc(image.licenca)}</a>` : esc(image.licenca);
    const credit = `${esc(image.autor)} · ${license} · <a href="${esc(image.fonte)}">Ficha da imagem</a> · imagem redimensionada`;
    return `<figure class="bookfigure">
      <img src="${esc(image.arquivo)}" alt="${esc(image.alt || image.legenda)}" decoding="async">
      <figcaption><strong>Figura ${u.id}.${index + 1}.</strong> ${esc(image.legenda)}
      <small>${credit}</small></figcaption></figure>`;
  }).join('');
}

function praticasDoCapitulo(u) {
  const dados = LIVRO[u.id];
  return `<section class="reading-practice"><h2>Oficina de fontes</h2>
    <p>Observe primeiro, leia a ficha da imagem e só depois interprete. Confira se a imagem é contemporânea ao acontecimento, uma recriação posterior ou um esquema atual.</p>
    <div class="curriculumgrid">
      <article><h3>Fundamental II · ${anoDoCapitulo(u)}º ano</h3>
      <p>${esc(PERCURSO_FUNDAMENTAL[u.id][2])}</p>
      <p><strong>Entrega:</strong> resposta em tópicos, esquema legendado ou explicação oral citando a figura.</p></article>
      <article><h3>Ensino Médio</h3><p>${esc(dados.atividade)}</p>
      <p>${esc(PERCURSO_MEDIO[dados.medio][1])}</p>
      <p><strong>Entrega:</strong> resposta argumentada com indicação das fontes e dos limites da interpretação.</p></article>
    </div></section>`;
}

function capituloDoLivro(u) {
  const dados = LIVRO[u.id];
  const p = paginaTexto(volumeAtivo(u),u.id);
  const leitura = u.reading.replace(/\bImagem\s+\d+\s*[—–-]\s*reprodução do material original\.\s*Fonte e direitos a verificar\.?/gi, '').trim();
  return `<nav class="chapterlinks no-print" aria-label="Seções do capítulo">
    <a href="#texto-do-capitulo">Texto · p. ${p}</a><a href="#painel-visual">Oficina visual · p. ${p+1}</a>
    <button class="outline" data-tab="quiz">Exercícios · p. ${p+2}</button><button class="outline" data-print-chapter>Imprimir / salvar capítulo</button></nav>
    <section class="chapterlead"><h2>Em poucas palavras</h2><p>${esc(dados.resumo)}</p>
    <p><strong>No tempo:</strong> ${esc(MARCOS_E_TERMOS[u.id][0])}</p>
    <p><strong>Conceitos-chave:</strong> ${u.concepts.map(c => esc(c)).join(' · ')}.</p></section>
    <section id="texto-do-capitulo" class="fulltext" tabindex="-1"><p class="page-ref">Página ${p} · BNCC ${codigosCapitulo(u)}</p>
    <h2>Texto didático</h2><div class="didactic-text">${textoDidatico(u)}</div></section>
    <aside class="info chapter-term"><strong>Glossário:</strong> ${esc(MARCOS_E_TERMOS[u.id][1])}</aside>
    <aside class="editorial"><strong>Para evitar equívocos</strong><p>${esc(u.editorialNote)}</p></aside>
    <section id="painel-visual" class="visualchapter" tabindex="-1"><p class="page-ref">Página ${p+1} · BNCC ${codigosCapitulo(u)}</p>
    <h2>Painel visual</h2><p class="muted">Leia as imagens e suas legendas em sequência.</p>
    <div class="figures">${imagensDoCapitulo(u)}</div>${praticasDoCapitulo(u)}</section>
    <section class="chapterreview"><h2>Retomada e autoavaliação</h2>
    <p>Explique uma relação entre dois conceitos-chave e cite uma figura ou trecho que apoie sua explicação. Depois, identifique uma pergunta que ainda precisa investigar.</p>
    <ul><li>Consigo localizar o tema no tempo e no espaço?</li><li>Separei o que pude observar do que interpretei?</li><li>Justifiquei minha conclusão com evidências?</li></ul>
    </section><details class="readmore no-print"><summary>Leitura complementar · texto original do curso</summary><div class="reading">${esc(leitura)}</div></details>
    <div class="actions no-print"><button class="primary" data-tab="quiz">Resolver as quatro questões →</button>
    <button class="outline" data-tab="plan">Consultar o plano de aula</button></div>`;
}

async function imprimirComImagens(scope) {
  await Promise.allSettled(Array.from(scope.querySelectorAll('img'), img => img.decode()));
  window.print();
}

function paginaEnem() {
  const trilhas = [
    ['Participação, cidadania e democracia', [5, 24, 25, 39, 43, 46, 47]],
    ['Trabalho, escravidão e desigualdades', [9, 20, 22, 37, 42, 44]],
    ['Expansão, circulação e disputas de poder', [13, 16, 27, 29, 34, 35]],
    ['Conflitos, autoritarismo e direitos humanos', [30, 31, 32, 33, 45, 46]],
  ];
  view.innerHTML = `<section class="hero"><span class="eyebrow">Ensino Médio · Revisão para o ENEM</span>
    <h1>História no ENEM</h1><p>Use os capítulos para praticar leitura de fontes, contextualização e comparação de interpretações em Ciências Humanas.</p></section>
    <section class="panel"><h2>Como praticar</h2>
    <ol><li>Escolha uma trilha. Leia as legendas e explique por que a fonte foi produzida e o que ela deixa de informar.</li>
    <li>Resolva as quatro questões autorais do capítulo sem consulta. Sublinhe o que o comando pede e justifique por que descartou uma alternativa.</li>
    <li>Confira o comentário do gabarito. Registre se o erro veio do vocabulário, da contextualização ou da leitura do enunciado.</li>
    <li>Refaça o tema usando uma questão de prova oficial e compare o tipo de evidência cobrado.</li></ol>
    <p>As 188 questões do livro são material autoral de estudo. Para conhecer a prova completa, consulte a <a href="https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos">coleção de provas e gabaritos do Inep</a>.</p>
    ${trilhas.map(([nome, ids]) => `<section class="tocsection"><h2>${esc(nome)}</h2><div class="actions">${ids.map(id => `<button class="outline" data-open="${id}">${esc(unit(id).title)}</button>`).join('')}</div></section>`).join('')}</section>`;
}

document.addEventListener('click', event => {
  const volumeButton = event.target.closest('[data-volume]');
  if (volumeButton) {
    volume = volumeButton.dataset.volume;
    search = '';
    period = 'todos';
    onlyFav = false;
    go('catalog');
  }
  const printButton = event.target.closest('[data-print-chapter]');
  if (printButton) {
    const u = unit(unitId);
    void abrirDocumentoDeImpressao(paginasCapitulo(u,volumeAtivo(u)),printButton);
  }
});
