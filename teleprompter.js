'use strict';

const $ = id => document.getElementById(id);
const scriptSource = $('scriptSource');
const chapter = $('chapter');
const segment = $('segment');
const screen = $('screen');
const editor = $('scriptEdit');
const customScript = $('customScript');
const speed = $('speed');
const fontSize = $('fontSize');
const play = $('play');
const slide = $('slide');
const cameraPreview = $('cameraPreview');
const slideContext = slide.getContext('2d');
const imageChapter = $('imageChapter');
const imageFiles = $('imageFiles');
const previousImage = $('previousImage');
const nextImage = $('nextImage');
const autoImages = $('autoImages');
const imageStatus = $('imageStatus');
const record = $('record');
const recordCamera = $('recordCamera');
const stop = $('stop');
const videoLink = $('saveVideo');
const recordStatus = $('recordStatus');
const drafts = new Map();
const lotesDeImagens = new Map();
const query = new URLSearchParams(location.search);

let animation = 0;
let lastTime = 0;
let position = 0;
let stream = null;
let recorder = null;
let videoUrl = '';
let trechosDoPlano = [];
let images = [];
let imageIndex = 0;
let imageLoad = 0;
let marcasDeImagem = [];
let frameTimer = 0;
let recordingPending = false;
let pedidoDeGravacao = 0;

function selectedId() {
  return Number(chapter.value);
}

function draftKey() {
  return `${scriptSource.value}.${chapter.value}.${segment.value}`;
}

function usandoPlano() {
  return scriptSource.value === 'plano';
}

function usandoTextoProprio() {
  return scriptSource.value === 'proprio';
}

function usandoNarrativaMesopotamia() {
  return usandoPlano() && PLANO_DE_AULA_2026[selectedId()-1]?.[0] === TITULO_MESOPOTAMIA;
}

function carregarTemas(id, parte) {
  const proprio = usandoTextoProprio();
  chapter.closest('label').hidden = proprio;
  segment.closest('label').hidden = proprio;
  $('restore').hidden = proprio;
  if (proprio) {
    chapter.replaceChildren();
    segment.replaceChildren();
    trocarRoteiro();
    sugerirImagens();
    return;
  }
  const temas = usandoPlano() ? PLANO_DE_AULA_2026 : ABERTURAS_DE_HISTORIA;
  chapter.replaceChildren();
  temas.forEach(([titulo], i) => {
    const rotulo = usandoPlano() ? titulo : `${String(i+1).padStart(2,'0')} · ${titulo}`;
    chapter.add(new Option(rotulo, String(i+1)));
  });
  chapter.value = String(id);
  if (!chapter.value) chapter.selectedIndex = usandoPlano() ? 1 : 0;
  atualizarSegmentos(parte);
  sugerirImagens();
}

function dividirTextoDoPlano(paragrafos) {
  const trechos = [];
  let inicio = 0;
  let palavras = 0;
  paragrafos.forEach((paragrafo, i) => {
    const quantidade = paragrafo.match(/\S+/g)?.length ?? 0;
    // Mantém parágrafos inteiros e evita que uma parte comece com uma linha em branco.
    if (quantidade && palavras >= 70 && palavras + quantidade > 160) {
      trechos.push(paragrafos.slice(inicio, i).join('\n'));
      inicio = i;
      palavras = 0;
    }
    palavras += quantidade;
  });
  trechos.push(paragrafos.slice(inicio).join('\n'));
  return trechos;
}

function textoFalado(text) {
  return text.replace(/\ba\.C\./g, 'antes de Cristo').replace(/\bd\.C\./g, 'depois de Cristo');
}

function roteiroOriginal() {
  if (usandoTextoProprio()) return '';
  const id = selectedId();
  const parte = Number(segment.value);
  if (usandoPlano()) {
    const [, paragrafos] = PLANO_DE_AULA_2026[id-1];
    if (usandoNarrativaMesopotamia()) {
      const inicioExercicios = paragrafos.findIndex(paragrafo => paragrafo.trim() === 'Exercícios:');
      if (segment.value === 'exercicios') return paragrafos.slice(inicioExercicios).join('\n');
      if (!parte) return paragrafos.slice(0, inicioExercicios).join('\n');
    }
    return parte ? trechosDoPlano[parte-1] : paragrafos.join('\n');
  }
  const [tema, abertura, pergunta] = ABERTURAS_DE_HISTORIA[id-1];
  const trechos = TEXTOS_DIDATICOS[id];
  if (parte) {
    const [assunto, fala] = trechos[parte-1];
    const ponte = assunto.endsWith('?') ? `${tema}. ${assunto} Vamos lá.` : `Hoje eu vou falar de um ponto sobre ${tema}: ${assunto.charAt(0).toLowerCase()+assunto.slice(1)}.`;
    return [ponte, textoFalado(fala)].join('\n\n');
  }
  return [abertura, ...trechos.map(([, fala])=>textoFalado(fala)), `Pra fechar, pense nesta pergunta: ${pergunta}`].join('\n\n');
}

function atualizarSegmentos(parte) {
  if (usandoPlano()) {
    const [, paragrafos] = PLANO_DE_AULA_2026[selectedId()-1];
    const inicioExercicios = usandoNarrativaMesopotamia()
      ? paragrafos.findIndex(paragrafo => paragrafo.trim() === 'Exercícios:')
      : paragrafos.length;
    trechosDoPlano = dividirTextoDoPlano(paragrafos.slice(0, inicioExercicios));
    segment.replaceChildren(new Option('Texto completo · do começo ao fim', '0'));
    if (trechosDoPlano.length > 1) {
      trechosDoPlano.forEach((_, i) => segment.add(new Option(`Parte ${i+1} de ${trechosDoPlano.length} · trecho opcional`, String(i+1))));
    }
    if (usandoNarrativaMesopotamia()) segment.add(new Option('Exercícios do texto', 'exercicios'));
  } else {
    segment.replaceChildren(new Option('Vídeo completo · abertura, explicação e pergunta', '0'));
    TEXTOS_DIDATICOS[selectedId()].forEach(([title], i) => segment.add(new Option(`Clipe ${i+1} · ${title}`, String(i+1))));
  }
  segment.value = parte ?? '0';
  if (!segment.value) segment.value = '0';
  trocarRoteiro();
}

function mostrarImagens(imagens = []) {
  $('imagePanel').hidden = !imagens.length;
  const cards = imagens.map((image, i) => {
    const figure = document.createElement('figure');
    const img = document.createElement('img');
    img.src = image.arquivo ?? image.src;
    img.alt = image.legenda;
    const caption = document.createElement('figcaption');
    const source = document.createElement('a');
    source.href = image.fonte;
    source.textContent = 'Ficha da imagem';
    const file = document.createElement('a');
    file.href = image.arquivo ?? image.src;
    file.download = image.arquivo ? '' : `${image.imagem}.webp`;
    file.textContent = 'Baixar imagem';
    const credit = document.createElement('small');
    credit.textContent = `${image.autor} · imagem redimensionada`;
    if (image.licencaUrl) {
      const license = document.createElement('a');
      license.href = image.licencaUrl;
      license.textContent = image.licenca;
      credit.append(' · ', license);
    } else {
      credit.append(` · ${image.licenca}`);
    }
    caption.append(`${i+1}. ${image.legenda} `, credit);
    if (image.trecho) {
      const cue = document.createElement('small');
      cue.textContent = `Entra em: “${image.trecho}…”`;
      caption.append(cue);
    }
    caption.append(source, ' · ', file);
    if (image.artigo) {
      const article = document.createElement('a');
      article.href = image.artigo;
      article.textContent = 'Contexto da figura';
      caption.append(' · ', article);
    }
    figure.append(img, caption);
    return figure;
  });
  $('visualNotes').replaceChildren(...cards);
}

function trocarRoteiro() {
  editor.value = drafts.get(draftKey()) ?? roteiroOriginal();
  mostrarTexto();
  $('copyStatus').textContent = '';
}

function mostrarTexto() {
  const speech = document.createElement('div');
  speech.className = 'speech';
  for (const chunk of editor.value.split(/\n+/)) {
    if (!chunk.trim()) continue;
    const paragraph = document.createElement('p');
    paragraph.textContent = chunk.trim();
    speech.append(paragraph);
  }
  screen.replaceChildren(speech);
  marcarTrechos();
  reiniciar();
  atualizarControles();
}

function marcarTrechos() {
  marcasDeImagem = [];
  const marcadas = new Set();
  for (const paragrafo of screen.querySelectorAll('.speech p')) {
    const texto = paragrafo.textContent;
    const pontos = images.flatMap(({trecho}, indice) => {
      const inicio = trecho && !marcadas.has(indice) ? texto.indexOf(trecho) : -1;
      return inicio < 0 ? [] : [{trecho, indice, inicio}];
    }).sort((a, b) => a.inicio - b.inicio);
    if (!pontos.length && !paragrafo.firstElementChild) continue;
    paragrafo.replaceChildren();
    let fim = 0;
    for (const {trecho, indice, inicio} of pontos) {
      if (inicio < fim) continue;
      const marca = document.createElement('span');
      marca.textContent = trecho;
      paragrafo.append(texto.slice(fim, inicio), marca);
      marcasDeImagem.push({marca, indice});
      marcadas.add(indice);
      fim = inicio + trecho.length;
    }
    paragrafo.append(texto.slice(fim));
  }
}

function atualizarImagemPelaLeitura(percurso) {
  if (!autoImages.checked || images.length < 2 || !cameraPreview.hidden) return;
  if (!marcasDeImagem.length) {
    mostrarImagem(Math.min(images.length-1, Math.floor(percurso*images.length)));
    return;
  }
  const linhaDeLeitura = screen.getBoundingClientRect().top + screen.clientHeight / 2;
  let indice = marcasDeImagem[0].indice;
  for (const {marca, indice: cena} of marcasDeImagem) {
    const primeiraLinha = marca.getClientRects()[0];
    if (primeiraLinha && primeiraLinha.top > linhaDeLeitura) break;
    indice = cena;
  }
  mostrarImagem(indice);
}

function segundosEstimados() {
  return editor.value.trim().split(/\s+/).filter(Boolean).length * 60 / Number(speed.value);
}

function atualizarControles() {
  const seconds = Math.round(segundosEstimados());
  const mins = Math.floor(seconds / 60);
  const rest = seconds % 60;
  const time = mins ? `${mins} min ${String(rest).padStart(2,'0')} s` : `${rest} s`;
  $('speedValue').value = `${speed.value} palavras/min`;
  $('fontValue').value = `${fontSize.value} px`;
  $('estimate').textContent = `Tempo estimado de fala: ${time}`;
  screen.style.setProperty('--script-size', `${fontSize.value}px`);
}

function pausar() {
  if (animation) cancelAnimationFrame(animation);
  animation = 0;
  play.textContent = 'Iniciar rolagem';
}

function reiniciar() {
  pausar();
  screen.scrollTop = 0;
  $('progress').value = 0;
  atualizarImagemPelaLeitura(0);
}

function rolar(timestamp) {
  const max = screen.scrollHeight-screen.clientHeight;
  const tempo = Math.max(1, segundosEstimados());
  const elapsed = lastTime ? Math.min(60, timestamp-lastTime) : 0;
  lastTime = timestamp;
  position += (max/tempo)*(elapsed/1000);
  screen.scrollTop = position;
  if (position >= max) {
    screen.scrollTop = max;
    pausar();
  } else {
    animation = requestAnimationFrame(rolar);
  }
}

function alternarRolagem() {
  if (animation) return pausar();
  if (!editor.value.trim()) return;
  const max = screen.scrollHeight-screen.clientHeight;
  if (max < 1) return;
  if (screen.scrollTop >= max-1) screen.scrollTop = 0;
  position = screen.scrollTop;
  lastTime = 0;
  play.textContent = 'Pausar rolagem';
  animation = requestAnimationFrame(rolar);
}

function nomeDoArquivo() {
  if (usandoTextoProprio()) return 'teleprompter-meu-texto';
  const temas = usandoPlano() ? PLANO_DE_AULA_2026 : ABERTURAS_DE_HISTORIA;
  const [title] = temas[selectedId()-1];
  const clean = title.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-');
  if (usandoPlano()) {
    const parte = segment.value === 'exercicios' ? 'exercicios'
      : Number(segment.value) ? `parte-${segment.value}` : 'texto-completo';
    return `plano-2026-${chapter.value}-${clean.slice(0,120)}-${parte}`;
  }
  const suffix = Number(segment.value) ? `clipe-${segment.value}` : 'video-completo';
  return `historia-2027-${chapter.value}-${clean}-${suffix}`;
}

function baixarRoteiro() {
  const url = URL.createObjectURL(new Blob([editor.value], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `${nomeDoArquivo()}.txt`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url), 1000);
}

function pararCaptura() {
  clearInterval(frameTimer);
  stream?.getTracks().forEach(track=>track.stop());
  stream = null;
  cameraPreview.srcObject = null;
  cameraPreview.hidden = true;
}

function atualizarGravacao() {
  const ocupada = recordingPending || Boolean(recorder);
  record.disabled = ocupada || !images.length;
  recordCamera.disabled = customScript.disabled = ocupada;
  imageChapter.disabled = imageFiles.disabled = scriptSource.disabled = chapter.disabled = segment.disabled = ocupada;
}

function desenharImagem() {
  const {bitmap, credit, trecho, title} = images[imageIndex];
  const {width, height} = slide;
  const imageHeight = trecho ? height - 57 : credit ? height - 30 : height;
  const scale = Math.min(width / bitmap.naturalWidth, imageHeight / bitmap.naturalHeight);
  const w = bitmap.naturalWidth * scale;
  const h = bitmap.naturalHeight * scale;
  slideContext.fillStyle = '#090c10';
  slideContext.fillRect(0, 0, width, height);
  slideContext.drawImage(bitmap, (width - w) / 2, (imageHeight - h) / 2, w, h);
  if (credit) {
    slideContext.fillStyle = '#fff';
    slideContext.textAlign = 'center';
    if (trecho) {
      slideContext.font = '20px system-ui';
      slideContext.fillText(title, width / 2, height - 32, width - 40);
    }
    slideContext.font = '16px system-ui';
    slideContext.fillText(credit, width / 2, height - 10, width - 40);
  }
}

function mostrarImagem(index) {
  if (index === imageIndex || !images[index]) return;
  imageIndex = index;
  desenharImagem();
  atualizarNavegacaoImagens();
}

function atualizarNavegacaoImagens(mensagem) {
  const comCamera = !cameraPreview.hidden;
  previousImage.disabled = comCamera || imageIndex <= 0;
  nextImage.disabled = comCamera || imageIndex >= images.length-1;
  slide.hidden = comCamera || !images.length;
  imageStatus.textContent = mensagem ?? (images.length
    ? `Imagem ${imageIndex+1} de ${images.length} · ${images[imageIndex].title}`
    : 'Escolha as imagens para o vídeo.');
  atualizarGravacao();
}

async function carregarImagens(figuras) {
  const pedido = ++imageLoad;
  images = [];
  imageIndex = 0;
  mostrarImagens();
  marcarTrechos();
  atualizarNavegacaoImagens(figuras.length ? 'Carregando imagens…' : 'Escolha as imagens para o vídeo.');
  const resultados = await Promise.allSettled(figuras.map(async figura => {
    const {src, file} = figura;
    const bitmap = new Image();
    const url = file ? URL.createObjectURL(file) : await src;
    try {
      bitmap.src = url;
      await bitmap.decode();
      return {...figura, bitmap, src: file ? undefined : url};
    } finally {
      if (file) URL.revokeObjectURL(url);
    }
  }));
  if (pedido !== imageLoad || !figuras.length) return;
  images = resultados.filter(resultado => resultado.status === 'fulfilled').map(resultado => resultado.value);
  if (!images.length) {
    atualizarNavegacaoImagens('Não foi possível abrir as imagens. Experimente arquivos JPG, PNG ou WebP.');
    return;
  }
  desenharImagem();
  mostrarImagens(images.filter(imagem => imagem.fonte));
  atualizarNavegacaoImagens(images.length < figuras.length ? `${images.length} de ${figuras.length} imagens abertas. Troque as que não carregaram, se desejar.` : undefined);
  marcarTrechos();
  const max = screen.scrollHeight-screen.clientHeight;
  atualizarImagemPelaLeitura(max > 0 ? screen.scrollTop/max : 0);
}

function carregarArquivoVisual(lote, caminho) {
  if (!lotesDeImagens.has(lote)) {
    const carregamento = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = caminho;
      script.onload = () => { script.remove(); resolve(); };
      script.onerror = () => { script.remove(); reject(new Error('Não foi possível abrir o lote de imagens.')); };
      document.head.append(script);
    }).catch(error => {
      lotesDeImagens.delete(lote);
      throw error;
    });
    lotesDeImagens.set(lote, carregamento);
  }
  return lotesDeImagens.get(lote);
}

function carregarLote(imagem) {
  const lote = imagem.slice(0,2);
  return carregarArquivoVisual(lote, `cenas-video/${lote}.js`).then(() => {
    const dados = IMAGENS_DAS_CENAS[imagem];
    if (!dados) throw new Error('Figura não encontrada no lote.');
    return `data:image/webp;base64,${dados}`;
  });
}

function carregarFiguraDoLivro(arquivo) {
  const imagem = IMAGENS_MESOPOTAMIA[arquivo];
  if (imagem) return `data:image/webp;base64,${imagem}`;
  return carregarArquivoVisual('livro', 'imagens-video.js')
    .then(() => `data:image/webp;base64,${IMAGENS_PARA_VIDEO[arquivo]}`);
}

function cenasDoTexto() {
  const cenas = CENAS_DO_PLANO[selectedId()];
  return usandoPlano() && cenas?.titulo === PLANO_DE_AULA_2026[selectedId()-1]?.[0]
    ? cenas.roteiro : [];
}

function carregarImagensDoLivro() {
  const fontes = imageChapter.value;
  let figuras;
  if (fontes === 'plano-ilustrado') {
    figuras = cenasDoTexto().map(({imagem, trecho, contexto}) => {
      const dados = FONTES_DAS_CENAS[imagem];
      return {...dados, imagem, trecho, legenda: contexto ? `Imagem de contexto · ${dados.legenda}` : dados.legenda};
    });
  } else {
    figuras = fontes === 'mesopotamia' ? CENAS_MESOPOTAMIA : LIVRO[fontes]?.imagens ?? [];
  }
  return carregarImagens(figuras.map(imagem => ({
    ...imagem,
    src: imagem.imagem ? carregarLote(imagem.imagem) : carregarFiguraDoLivro(imagem.arquivo),
    title: imagem.legenda,
    credit: `${imagem.autor} · Wikimedia Commons · ${imagem.licenca} · imagem redimensionada`,
    trecho: imagem.trecho,
  })));
}

function sugerirImagens() {
  const cenas = cenasDoTexto();
  imageChapter.querySelector('option[value="plano-ilustrado"]').disabled = !cenas.length;
  if (imageFiles.files.length) return;
  if (usandoNarrativaMesopotamia()) imageChapter.value = 'mesopotamia';
  else if (cenas.length) imageChapter.value = 'plano-ilustrado';
  else imageChapter.value = scriptSource.value === 'livro' ? chapter.value : '';
  carregarImagensDoLivro();
}

async function gravar(comCamera = false) {
  if (recordingPending || recorder || (!comCamera && !images.length)) return;
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined' || (!comCamera && !slide.captureStream)) {
    recordStatus.textContent = 'A gravação não está disponível neste navegador. Experimente Chrome ou Edge.';
    return;
  }
  const pedido = ++pedidoDeGravacao;
  const aparelhos = comCamera ? 'a câmera e o microfone' : 'o microfone';
  recordingPending = true;
  atualizarGravacao();
  recordStatus.textContent = `Aguardando permissão para usar ${aparelhos}…`;
  let midia;
  try {
    midia = await navigator.mediaDevices.getUserMedia({
      audio: true,
      video: comCamera ? { facingMode: 'user', width: { ideal: 1280 } } : false,
    });
    if (pedido !== pedidoDeGravacao) {
      midia.getTracks().forEach(track => track.stop());
      return;
    }
    stream = comCamera ? midia : slide.captureStream(12);
    if (!comCamera) midia.getAudioTracks().forEach(track => stream.addTrack(track));
    const formatos = comCamera
      ? ['video/mp4', 'video/webm;codecs=vp8,opus', 'video/webm']
      : ['video/webm;codecs=vp8,opus', 'video/mp4', 'video/webm'];
    const mimeType = formatos.find(type=>MediaRecorder.isTypeSupported(type));
    recorder = new MediaRecorder(stream, mimeType ? { mimeType } : {});
    const filename = nomeDoArquivo() + (comCamera ? '-camera' : '');
    const chunks = [];
    const session = recorder;
    session.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
    session.onerror = () => {
      recordStatus.textContent = 'A gravação foi interrompida pelo navegador.';
    };
    session.onstop = () => {
      const type = session.mimeType || chunks[0]?.type || 'video/webm';
      pararCaptura();
      recorder = null;
      atualizarNavegacaoImagens();
      stop.disabled = true;
      if (!chunks.length) {
        recordStatus.textContent = 'Nenhum vídeo foi gerado. Tente gravar por alguns segundos.';
        return;
      }
      if (videoUrl) URL.revokeObjectURL(videoUrl);
      videoUrl = URL.createObjectURL(new Blob(chunks, { type }));
      videoLink.href = videoUrl;
      videoLink.download = `${filename}.${type.startsWith('video/mp4') ? 'mp4' : 'webm'}`;
      videoLink.hidden = false;
      recordStatus.textContent = 'Gravação pronta. Baixe o vídeo antes de fechar a página.';
    };
    recorder.start(1000);
    if (comCamera) {
      cameraPreview.srcObject = stream;
      cameraPreview.hidden = false;
      atualizarNavegacaoImagens();
    } else {
      desenharImagem();
      frameTimer = setInterval(desenharImagem, 1000 / 12);
    }
    stop.disabled = false;
    recordStatus.textContent = comCamera
      ? 'Gravando com a câmera. Inicie a rolagem para ler o roteiro sobre a prévia.'
      : 'Gravando imagens e voz. Inicie a rolagem ou troque as imagens pelos botões.';
  } catch (error) {
    if (pedido !== pedidoDeGravacao) return;
    pararCaptura();
    midia?.getTracks().forEach(track => track.stop());
    recorder = null;
    atualizarNavegacaoImagens();
    recordStatus.textContent = error.name === 'NotAllowedError'
      ? `Não foi autorizado usar ${aparelhos}.`
      : `Não foi possível iniciar o vídeo. Confira se o navegador pode usar ${aparelhos}.`;
  } finally {
    if (pedido === pedidoDeGravacao) {
      recordingPending = false;
      atualizarGravacao();
    }
  }
}

function abrirEditorDeTexto() {
  $('editor').open = true;
  editor.focus();
}

scriptSource.onchange = () => {
  carregarTemas();
  if (usandoTextoProprio()) abrirEditorDeTexto();
};
customScript.onclick = () => {
  if (!usandoTextoProprio()) {
    scriptSource.value = 'proprio';
    carregarTemas();
  }
  abrirEditorDeTexto();
};
chapter.onchange = () => {
  atualizarSegmentos();
  sugerirImagens();
};
segment.onchange = trocarRoteiro;
speed.oninput = atualizarControles;
fontSize.oninput = () => { pausar(); atualizarControles(); };
editor.oninput = () => { drafts.set(draftKey(),editor.value); mostrarTexto(); };
$('restore').onclick = () => { drafts.delete(draftKey()); trocarRoteiro(); };
play.onclick = alternarRolagem;
$('reset').onclick = reiniciar;
$('mirror').onclick = () => {
  const espelhado = screen.classList.toggle('mirror');
  $('mirror').setAttribute('aria-pressed',espelhado);
};
$('fullScreen').onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.querySelector('.studio').requestFullscreen();
  } catch {
    $('estimate').textContent += ' · A tela cheia não está disponível neste navegador.';
  }
};
document.addEventListener('fullscreenchange', () => {
  $('fullScreen').textContent = document.fullscreenElement ? 'Sair da tela cheia' : 'Tela cheia';
});
screen.addEventListener('scroll', () => {
  const max = screen.scrollHeight-screen.clientHeight;
  const percurso = max > 0 ? screen.scrollTop / max : 0;
  $('progress').value = percurso * 100;
  atualizarImagemPelaLeitura(percurso);
});
screen.addEventListener('wheel',pausar,{passive:true});
screen.addEventListener('touchstart',pausar,{passive:true});
screen.addEventListener('keydown',event => {
  if (event.code === 'Space') { event.preventDefault(); alternarRolagem(); }
  if (event.key === 'Home') { event.preventDefault(); reiniciar(); }
});
$('download').onclick = baixarRoteiro;
$('copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText(editor.value);
    $('copyStatus').textContent = 'Roteiro copiado.';
  } catch {
    $('editor').open = true;
    editor.select();
    $('copyStatus').textContent = 'Texto selecionado. Use o comando Copiar do seu aparelho.';
  }
};
ABERTURAS_DE_HISTORIA.forEach(([titulo], i) => imageChapter.add(new Option(titulo, String(i+1))));
imageChapter.onchange = () => {
  imageFiles.value = '';
  carregarImagensDoLivro();
};
imageFiles.onchange = () => {
  if (!imageFiles.files.length) return;
  imageChapter.value = '';
  carregarImagens(Array.from(imageFiles.files, file => ({file, title: file.name})));
};
previousImage.onclick = () => { autoImages.checked = false; mostrarImagem(imageIndex-1); };
nextImage.onclick = () => { autoImages.checked = false; mostrarImagem(imageIndex+1); };
record.onclick = () => gravar();
recordCamera.onclick = () => gravar(true);
stop.onclick = () => {
  if (recorder?.state === 'recording') {
    stop.disabled = true;
    recorder.stop();
  }
};
window.addEventListener('pagehide', () => {
  pedidoDeGravacao++;
  if (recordingPending) {
    recordingPending = false;
    atualizarGravacao();
  }
  if (recorder?.state === 'recording') recorder.stop();
  pararCaptura();
  if (videoUrl) URL.revokeObjectURL(videoUrl);
});

const mostrandoLivro = query.get('material') === 'livro' || query.has('capitulo');
scriptSource.value = mostrandoLivro ? 'livro' : 'plano';
carregarTemas(query.get(mostrandoLivro ? 'capitulo' : 'tema'), query.get('parte'));
