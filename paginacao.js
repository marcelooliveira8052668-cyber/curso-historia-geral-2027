const BIMESTRES = {
  6: [[1,2,3,4], [5,6,11], [7,8,9], [10,12,13]],
  7: [[14,15], [16,18,36], [17,19], [20,37]],
  8: [[21,22,23], [24,25,26,27], [38,39,28,29], [40,41,42]],
  9: [[30,31,43], [32,33,44], [34,35,45], [46,47]],
};
BIMESTRES.medio = ANOS.map(ano => BIMESTRES[ano].flat());

const rotuloEtapa = volume => volume === 'medio' ? 'Ensino Médio' : `${volume}º ano`;
const idsVolume = volume => BIMESTRES[volume].flat();
const numeroBimestre = (volume, id) => BIMESTRES[volume].findIndex(ids => ids.includes(id)) + 1;
const totalPaginasSumario = volume => Math.ceil(idsVolume(volume).length / 20);
const paginaTexto = (volume, id) => 2 + totalPaginasSumario(volume) + 3 * idsVolume(volume).indexOf(id);
const volumeAtivo = u => volume === 'medio' ? 'medio' : anoDoCapitulo(u);
const paginaProva = (volume, id) => 2 + totalPaginasSumario(volume) + idsVolume(volume).indexOf(id);

function codigosCapitulo(u) {
  return `${PERCURSO_FUNDAMENTAL[u.id][0]} · EM13CHS101 · EM13CHS${LIVRO[u.id].medio}`;
}

function textoDidatico(u) {
  return TEXTOS_DIDATICOS[u.id].map(([subtitulo, texto]) =>
    `<section><h3>${esc(subtitulo)}</h3><p>${esc(texto)}</p></section>`).join('');
}

function questoesParaPapel(u) {
  return u.questions.map((q, i) => `<section class="paper-question">
    <h3>Questão ${i + 1}</h3><p>${esc(q.statement.replace(/^SITUAÇÃO-PROBLEMA\s*—\s*/i, ''))}</p>
    <ol type="A">${q.options.map(option => `<li>${esc(option)}</li>`).join('')}</ol></section>`).join('');
}

function folha(numero, topo, conteudo, rodape, id = '') {
  return `<article class="a4-sheet" ${id ? `id="${id}"` : ''}>
    <header class="sheet-header">${esc(topo)}</header>
    <div class="sheet-body">${conteudo}</div>
    <footer class="sheet-footer"><span>${esc(rodape)}</span><b aria-label="Página ${numero}">${numero}</b></footer>
  </article>`;
}

function paginasCapitulo(u, etapa) {
  const dados = LIVRO[u.id];
  const p = paginaTexto(etapa, u.id);
  const topo = `${rotuloEtapa(etapa)} · ${numeroBimestre(etapa,u.id)}º bimestre · Capítulo ${u.id}`;
  const rodape = `BNCC · ${codigosCapitulo(u)}`;
  return folha(p, topo, `<h1>${esc(u.title)}</h1><p class="sheet-subtitle">Texto didático</p>
    <div class="paper-intro"><strong>Para começar:</strong> ${esc(dados.resumo)}<br>
    <strong>No tempo:</strong> ${esc(MARCOS_E_TERMOS[u.id][0])}</div>${textoDidatico(u)}
    <p class="paper-note"><strong>Glossário:</strong> ${esc(MARCOS_E_TERMOS[u.id][1])}</p>
    <p class="paper-note"><strong>Conceitos-chave:</strong> ${u.concepts.map(c => esc(c)).join(' · ')}.</p>
    <p class="paper-note"><strong>Olhar histórico:</strong> ${esc(u.editorialNote)}</p>`, rodape, `folha-${p}`) +
    folha(p+1, topo, `<h1>${esc(u.title)}</h1><p class="sheet-subtitle">Imagens e oficina de fontes</p>
    <div class="figures">${imagensDoCapitulo(u)}</div>${praticasDoCapitulo(u)}
    <p class="paper-note"><strong>Habilidades da BNCC:</strong> ${esc(PERCURSO_FUNDAMENTAL[u.id][1])} (Fundamental II).
    Comparar fontes em linguagens diversas e ${esc(PERCURSO_MEDIO[dados.medio][0].toLowerCase())} (Ensino Médio).</p>`, rodape, `folha-${p+1}`) +
    folha(p+2, topo, `<h1>${esc(u.title)}</h1><p class="sheet-subtitle">Exercícios de revisão</p>
    <p><strong>Nome:</strong> ___________________________________ <strong>Data:</strong> ___/___/______</p>
    <div class="paper-questions">${questoesParaPapel(u)}</div>`, rodape, `folha-${p+2}`);
}

function paginasVolume(etapa, caderno = false) {
  const ids = idsVolume(etapa);
  const nome = caderno ? 'Caderno de provas' : 'Livro do estudante';
  const capa = folha(1, `Edição escolar 2027 · ${rotuloEtapa(etapa)}`,
    `<div class="sheet-cover"><p class="sheet-subtitle">${nome}</p><h1>História<br>em Aula</h1>
    <h2>${rotuloEtapa(etapa)}</h2><p>História Geral e do Brasil</p><p>Texto-base: Marcelo Oliveira</p>
    <p>${caderno ? 'Provas por capítulo e avaliações de síntese por bimestre.' : 'Textos didáticos, imagens históricas, oficinas e exercícios.'}</p>
    <p><strong>Nome:</strong> ___________________________________</p><p><strong>Turma:</strong> ___________________________________</p></div>
    <div class="sheet-sources"><p><strong>Referências curriculares:</strong> <a href="${BNCC_OFICIAL.fundamental}">BNCC do Fundamental</a> e <a href="${BNCC_OFICIAL.medio}">BNCC do Ensino Médio</a>. As habilidades aparecem na página em que são mobilizadas.</p>
    <p><strong>Créditos:</strong> Imagens obtidas no Wikimedia Commons. O crédito, a licença e o link para a ficha acompanham cada figura.</p></div>`,
    'História em Aula · 2027');
  let sumario = '';
  for (let start = 0; start < ids.length; start += 20) {
    const linhas = ids.slice(start,start+20).map(id => {
      const u = unit(id);
      const p = caderno ? paginaProva(etapa,id) : paginaTexto(etapa,id);
      const linhaPaginas = caderno ? `<td><a href="#prova-${p}">${p}</a></td>` :
        [p,p+1,p+2].map(n => `<td><a href="#folha-${n}">${n}</a></td>`).join('');
      return `<tr><td>${numeroBimestre(etapa,id)}º</td><td>${id}</td><th scope="row">${esc(u.title)}</th>${linhaPaginas}</tr>`;
    }).join('');
    const finais = caderno && start + 20 >= ids.length ? `<h2>Avaliações de síntese</h2><ul class="bim-index">
      ${BIMESTRES[etapa].map((_, b) => `<li><a href="#prova-${paginaBimestral(etapa,b+1)}">${b+1}º bimestre · p. ${paginaBimestral(etapa,b+1)}</a></li>`).join('')}</ul>` : '';
    sumario += folha(2 + start/20, `${rotuloEtapa(etapa)} · ${nome}`,
      `<h1>Sumário</h1><table class="sheet-toc">
      <thead><tr><th scope="col">Bim.</th><th scope="col">Cap.</th><th scope="col">Título</th>${caderno ? '<th scope="col">Prova</th>' :
        '<th scope="col">Texto</th><th scope="col">Oficina</th><th scope="col">Exercícios</th>'}</tr></thead>
      <tbody>${linhas}</tbody></table>${finais}`, 'História em Aula · 2027');
  }
  const paginas = caderno ? ids.map(id => folhaProvaCapitulo(unit(id),etapa,paginaProva(etapa,id))).join('') +
    BIMESTRES[etapa].map((_, i) => folhasProvaBimestral(etapa,i+1,paginaBimestral(etapa,i+1))).join('') :
    ids.map(id => paginasCapitulo(unit(id),etapa)).join('');
  return capa + sumario + paginas;
}

function paginaBimestral(etapa, bimestre) {
  return 2 + totalPaginasSumario(etapa) + idsVolume(etapa).length +
    BIMESTRES[etapa].slice(0,bimestre-1).reduce((total, ids) => total + Math.ceil(ids.length/2),0);
}

function provaQuestao(u, numero, aberta) {
  const [comando, correta, ...resto] = PROVAS[u.id];
  if (aberta) return `<section class="paper-question"><h3>${numero}. Resposta escrita</h3>
    <p>${esc(resto[3])}</p><div class="response-lines" aria-hidden="true"></div></section>`;
  const alternativas = [correta, ...resto.slice(0,3)];
  const pos = chaveObjetiva(u);
  alternativas.push(...alternativas.splice(0, (4-pos)%4));
  return `<section class="paper-question"><h3>${numero}. Marque uma alternativa</h3>
    <p>${esc(comando)}</p><ol type="A">${alternativas.map(a=>`<li>${esc(a)}</li>`).join('')}</ol></section>`;
}

function chaveObjetiva(u) {
  return [2,0,3,1,1,3,0,2,3,0,1,2,1][(u.id-1)%13];
}

function dadosAluno() {
  return '<p class="student-info"><strong>Nome:</strong> _________________________________________ <strong>Turma:</strong> ________<br><strong>Data:</strong> ____/____/______ &nbsp; <strong>Nota:</strong> ________</p>';
}

function folhaProvaCapitulo(u, etapa, p) {
  return folha(p, `${rotuloEtapa(etapa)} · ${numeroBimestre(etapa,u.id)}º bimestre · Capítulo ${u.id}`,
    `<h1>Prova de História</h1><p class="sheet-subtitle">${esc(u.title)}</p>${dadosAluno()}
    <p><strong>Instruções:</strong> marque uma opção na questão 1. Responda à questão 2 com suas palavras. Cite um detalhe da figura na questão 3.</p>
    ${provaQuestao(u,1,false)}${provaQuestao(u,2,true)}
    <section class="paper-question assessment-visual"><h3>3. Leitura de fonte</h3>
    ${imagensDoCapitulo(u,1)}<p>Descreva um detalhe que você observou e explique como ele se relaciona ao tema do capítulo.</p>
    <div class="response-lines" aria-hidden="true"></div></section>`,
    `BNCC · ${codigosCapitulo(u)}`, `prova-${p}`);
}

function folhasProvaBimestral(etapa,bimestre,inicio) {
  const ids = BIMESTRES[etapa][bimestre-1];
  return Array.from({length: Math.ceil(ids.length/2)}, (_, i) => {
    const bloco = ids.slice(i*2,i*2+2).map(unit);
    return folha(inicio+i, `${rotuloEtapa(etapa)} · ${bimestre}º bimestre`,
      `<h1>${i ? 'Avaliação bimestral · continuação' : 'Avaliação bimestral de História'}</h1>
      ${i ? '<p><strong>Nome:</strong> _________________________________________</p>' : dadosAluno()}
      ${i ? '' : '<p><strong>Instruções:</strong> marque uma alternativa em cada questão objetiva. Escreva as demais respostas com suas palavras.</p>'}
      ${bloco.map((u,j) => `<div class="bim-prova"><h2>${esc(u.title)}</h2><p class="bim-bncc">BNCC · ${codigosCapitulo(u)}</p>
      ${provaQuestao(u,i*4+j*2+1,false)}${provaQuestao(u,i*4+j*2+2,true)}</div>`).join('')}`,
      'História em Aula · 2027', `prova-${inicio+i}`);
  }).join('');
}

function gabarito(u, numero = 1, incluirFonte = true) {
  return `<section><h3>${esc(u.title)}</h3>
    <p><strong>${numero}. ${'ABCD'[chaveObjetiva(u)]}.</strong> ${esc(PROVAS[u.id][1])}</p>
    <p><strong>${numero+1}. Resposta esperada:</strong> ${esc(PROVAS[u.id][6])}</p>
    ${incluirFonte ? `<p><strong>${numero+2}. Leitura de fonte:</strong> aceite um detalhe verificável na figura 1 e uma relação histórica justificada. Use a legenda e o texto didático como referência.</p>` : ''}</section>`;
}

function renderAvaliacao(etapa,bimestre,u) {
  const conteudo = u ? folhaProvaCapitulo(u,etapa,1) : folhasProvaBimestral(etapa,bimestre,1);
  view.innerHTML = `<div class="assessment-tools no-print"><button class="outline" data-back-assessment>← Voltar</button>
    <button class="primary" data-print-assessment>Imprimir prova sem gabarito</button>
    <button class="outline" id="showAssessmentKey" aria-expanded="false" aria-controls="assessmentKey">Mostrar gabarito · professor</button></div>
    <div id="assessmentKey" class="panel no-print" hidden></div><div class="assessment-preview">${conteudo}</div>`;
  $('#showAssessmentKey').onclick = e => {
    const painel = $('#assessmentKey');
    painel.hidden = !painel.hidden;
    e.target.setAttribute('aria-expanded', !painel.hidden);
    e.target.textContent = painel.hidden ? 'Mostrar gabarito · professor' : 'Ocultar gabarito';
    painel.innerHTML = painel.hidden ? '' : `<h2>Gabarito e orientação de correção</h2>
      ${u ? gabarito(u) : BIMESTRES[etapa][bimestre-1].map((id,i)=>gabarito(unit(id),i*2+1,false)).join('')}
      <p><strong>Sugestão de pontuação:</strong> atribua peso igual aos itens. Nas respostas abertas, aceite formulações equivalentes e considere evidência, explicação e pertinência.</p>`;
  };
  $('[data-print-assessment]').onclick = () => void abrirDocumentoDeImpressao(conteudo);
  view.focus({preventScroll:true});
  window.scrollTo(0,0);
}

function controlesProvas(etapa) {
  return `<section class="assessment-tools no-print"><h2>Avaliações · ${rotuloEtapa(etapa)}</h2>
    <p>Na versão para o aluno, provas e avaliações bimestrais saem sem gabarito.</p>
    <div class="actions">${BIMESTRES[etapa].map((_, i) =>
      `<button class="outline" data-prova-bimestre="${i+1}" data-etapa="${etapa}">${i+1}º bimestre</button>`).join('')}
    <button class="outline" data-print-caderno="${etapa}">Imprimir caderno de provas</button></div></section>`;
}

function imprimirVolume(button, selecao) {
  return abrirDocumentoDeImpressao(paginasVolume(selecao), button);
}

async function abrirDocumentoDeImpressao(conteudo, button) {
  if (document.querySelector('.print-document')) return;
  const imprimir = document.createElement('div');
  imprimir.className = 'print-document';
  imprimir.innerHTML = conteudo;
  const cleanup = () => {
    imprimir.remove();
    document.body.classList.remove('printing-book');
    if (button) button.disabled = false;
  };
  if (button) button.disabled = true;
  document.body.append(imprimir);
  document.body.classList.add('printing-book');
  window.addEventListener('afterprint', cleanup, { once: true });
  await imprimirComImagens(imprimir);
}

document.addEventListener('click', e => {
  const caderno = e.target.closest('[data-print-caderno]');
  if (caderno) void abrirDocumentoDeImpressao(paginasVolume(caderno.dataset.printCaderno,true),caderno);
  const prova = e.target.closest('[data-prova-capitulo],[data-prova-bimestre]');
  if (prova) renderAvaliacao(prova.dataset.etapa,Number(prova.dataset.provaBimestre),unit(prova.dataset.provaCapitulo));
  if (e.target.closest('[data-back-assessment]')) {
    if (page === 'unit') openUnit();
    else if (page === 'teacher' || page === 'catalog') sumarioDoLivro(page === 'teacher');
    view.focus({preventScroll:true});
  }
});
