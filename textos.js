// Leitura principal da edição escolar. Cada capítulo tem blocos curtos para uso em aula.
const TEXTOS_DIDATICOS = {
  1: [
    ['Por que tantas cidades surgiram perto de rios?', 'No Egito, o Nilo favoreceu as plantações. Na Mesopotâmia, rios como o Tigre e o Eufrates forneciam água a campos irrigados. Em outras regiões, como o vale do Indo, também se formaram cidades. Ter água ajudava a produzir alimentos, mas rios sozinhos não criavam cidades: era preciso organizar o trabalho, guardar colheitas e trocar produtos.'],
    ['Quem organizava o trabalho?', 'Com o crescimento das cidades, algumas pessoas passaram a exercer funções diferentes, como governar, cultivar, fabricar objetos e cuidar de templos. Em algumas sociedades, autoridades e sacerdotes controlavam terras ou estoques. Essa organização era desigual e não funcionava da mesma forma em todos os lugares.'],
    ['Para que servia a escrita?', 'A escrita permitia registrar quantidades, decisões e crenças. Uma tabuleta podia anotar uma entrega de grãos; uma inscrição num monumento podia divulgar a ordem de um governante. Esses registros ajudam a conhecer o passado, mas mostram mais sobre quem podia mandar escrever do que sobre quem não tinha esse acesso.'],
  ],
  2: [
    ['O Nilo e a vida cotidiana', 'O Egito antigo se desenvolveu às margens do Nilo, em uma região em grande parte desértica. As cheias periódicas depositavam sedimentos sobre o solo. Os egípcios aproveitavam a água para cultivar, pescar e transportar pessoas e produtos. Isso ajuda a explicar por que tantas comunidades se concentravam perto do rio.'],
    ['O faraó e sua administração', 'O faraó governava e exercia funções religiosas. Ele dependia de autoridades locais, funcionários e trabalhadores para administrar um território extenso. Os escribas, que sabiam ler e escrever, registravam impostos, colheitas e ordens. A maioria da população não tinha o mesmo acesso à escrita nem ao poder.'],
    ['O que contam as tumbas?', 'As pirâmides de Gizé foram erguidas como monumentos funerários para faraós do Reino Antigo. Séculos depois, textos como o Papiro de Ani representaram o julgamento dos mortos. Compare essas fontes: ambas ajudam a entender crenças funerárias, mas foram feitas em épocas diferentes e não descrevem a vida de todos os egípcios.'],
  ],
  3: [
    ['Entre o Tigre e o Eufrates', 'Mesopotâmia significa “entre rios”. Em áreas de pouca chuva, comunidades abriram canais para levar água às plantações. A região abrigou cidades e reinos de povos como sumérios, babilônios e assírios. Nem todos viveram ao mesmo tempo nem obedeceram sempre ao mesmo governante.'],
    ['Cidades, reinos e leis', 'Uma cidade-Estado governava a si mesma e às terras ao redor. Ao conquistar outras cidades, alguns líderes formaram reinos maiores. Na Babilônia, parte das leis de Hamurábi foi gravada em uma estela. As penas podiam variar de acordo com a posição social das pessoas, e já existiam coleções de leis antes dessa.'],
    ['Escrita para registrar decisões', 'Na escrita cuneiforme, sinais eram pressionados em argila com um instrumento pontudo. Uma tabuleta pequena podia registrar uma quantidade de cevada. Já uma estela de pedra servia como monumento durável. O suporte, o tamanho e o lugar onde um texto aparecia ajudam a entender para que ele servia.'],
  ],
  4: [
    ['Cidades junto ao mar', 'Os fenícios viveram na costa do Mediterrâneo oriental, em cidades como Biblos, Tiro e Sídon. Cada cidade tinha seu próprio governo. Em vez de formar um único país, elas mantinham contatos e disputavam oportunidades de comércio.'],
    ['Viagens, trocas e portos', 'Navegadores fenícios transportavam mercadorias como madeira, tecidos tingidos, metais e objetos artesanais. Ao longo das rotas, surgiram pontos de comércio e assentamentos. Cartago, no norte da África, começou como fundação fenícia e, com o tempo, tornou-se um centro de poder próprio.'],
    ['Um alfabeto que viajou', 'Os fenícios usavam sinais que representavam principalmente consoantes. O alfabeto aparece em inscrições como a do sarcófago de Airão, de Biblos. Outros povos adaptaram essas formas de escrita. Os gregos, por exemplo, usaram alguns sinais de origem fenícia para representar vogais.'],
  ],
  5: [
    ['O que era uma pólis?', 'A Grécia antiga era formada por comunidades políticas independentes, as pólis. Cada uma reunia uma cidade e terras próximas. Antes da formação dessas comunidades, sociedades como a cretense já construíam palácios e mantinham trocas no Egeu. Cnossos é um vestígio desse período anterior.'],
    ['Atenas e Esparta não eram iguais', 'Em Atenas, cidadãos podiam participar diretamente de assembleias. Mulheres, estrangeiros residentes e pessoas escravizadas ficavam fora dos direitos políticos. Esparta organizou a educação dos cidadãos homens em torno da disciplina militar e dependia do trabalho dos hilotas, população submetida à cidade. Nenhum dos dois modelos representa toda a Grécia.'],
    ['O que as fontes mostram?', 'O Partenon era um templo da Acrópole de Atenas. Já os óstracos eram fragmentos de cerâmica que podiam receber o nome de alguém a ser afastado da cidade. Monumentos, objetos políticos, peças de teatro e textos filosóficos mostram dimensões diferentes da vida grega. Após as conquistas de Alexandre, práticas gregas circularam e se combinaram com outras tradições.'],
  ],
  6: [
    ['Como funcionava a República?', 'Na República romana, magistrados administravam a cidade e o Senado tinha grande influência. Pessoas de origens e posições diferentes não tinham o mesmo poder. Guerras e conquistas trouxeram riqueza e pessoas escravizadas, mas também ampliaram disputas por terras, cargos e comando de exércitos.'],
    ['Por que Augusto marca uma mudança?', 'Depois de guerras civis, Otávio reuniu poderes militares e políticos. Em 27 a.C., recebeu o título de Augusto. Muitas instituições da República continuaram existindo, mas o governante passou a concentrar decisões. O retrato de Augusto ajuda a perguntar como ele queria ser visto.'],
    ['Um império cheio de diferenças', 'Roma governou territórios do Mediterrâneo e de outras regiões, com línguas e costumes diversos. A cidadania foi ampliada ao longo dos séculos, sem eliminar desigualdades. O cristianismo, inicialmente perseguido em diferentes momentos, ganhou apoio imperial no século IV. Depois do fim do governo imperial no Ocidente, o Império Romano do Oriente continuou existindo.'],
  ],
  7: [
    ['Quem foi Carlos Magno?', 'Carlos Magno governou os francos e ampliou seus territórios por meio de guerras e alianças. Em 800, o papa Leão III o coroou imperador em Roma. A cerimônia aproximou o governante da Igreja e reforçou a ideia de um império cristão no Ocidente.'],
    ['Como governar um território tão grande?', 'O imperador confiava tarefas a autoridades locais, como condes, e enviava representantes para supervisionar seu trabalho. Na corte e nos mosteiros, estudiosos revisavam, copiavam e ensinavam textos. Esse incentivo à escrita e ao estudo ficou conhecido como Renascimento Carolíngio.'],
    ['Por que houve uma divisão?', 'Depois da morte de Carlos Magno, seus herdeiros disputaram o poder. Em 843, o Tratado de Verdun dividiu o império em três partes entre seus netos. O mapa mostra a partilha; não use suas fronteiras como se já fossem as dos países europeus atuais.'],
  ],
  8: [
    ['A Igreja estava presente em muitos espaços', 'Na Europa medieval, paróquias, mosteiros e bispados faziam parte do cotidiano de muitas comunidades. Celebravam cerimônias e organizavam festas, mas também administravam terras e riquezas. A Igreja tinha, portanto, influência religiosa, econômica e política.'],
    ['Mosteiros e cidades tinham papéis diferentes', 'Em mosteiros como Fontenay, religiosos viviam em comunidade, trabalhavam e seguiam regras próprias. Em muitas cidades, a catedral era a igreja do bispo e um ponto de referência para a população. A fotografia moderna registra o edifício que chegou até nós; não mostra diretamente quem vivia e trabalhava ali.'],
    ['Quem podia nomear um bispo?', 'Essa pergunta esteve no centro da Querela das Investiduras. Bispos tinham autoridade religiosa e, em muitos lugares, controlavam terras e cargos. Por isso, governantes e papas tentaram influenciar suas nomeações. O encontro entre Henrique IV e o papa em Canossa foi um episódio de uma disputa que prosseguiu depois dele.'],
  ],
  9: [
    ['Terra, renda e obrigações', 'Em muitas áreas da Europa medieval, a agricultura sustentava a vida econômica. Senhores controlavam terras e recebiam rendas, produtos ou dias de trabalho. Parte dos camponeses vivia em condição servil, com obrigações ligadas à terra. Outros tinham condições diferentes: nem todo camponês era servo.'],
    ['Servo e vassalo eram a mesma coisa?', 'Não. A servidão dizia respeito principalmente às obrigações de camponeses. A vassalagem era uma relação de compromisso entre membros das elites. Um vassalo podia prometer fidelidade e serviços a um senhor em troca de proteção ou de direitos sobre terras.'],
    ['Um calendário também conta uma história', 'As iluminuras mostram atividades como arar em março e semear em outubro. Elas ajudam a reconhecer tarefas e mudanças ao longo do ano. Porém, foram produzidas para pessoas ricas e apresentam o campo pelo olhar de quem encomendou o manuscrito.'],
  ],
  10: [
    ['Como surgiu o islã?', 'O islã surgiu no século VII na Península Arábica com a pregação de Maomé. Em 622, ele e seus seguidores migraram de Meca para Medina, episódio chamado Hégira. A nova religião reuniu comunidades de fiéis em torno de práticas e crenças comuns.'],
    ['O que eram os califados?', 'Após a morte de Maomé, califas lideraram comunidades e governos islâmicos. Seus territórios se expandiram por guerras, acordos e alianças. O mapa omíada mostra a extensão de um governo em certo momento. Não quer dizer que todos os habitantes tivessem a mesma língua, origem ou religião.'],
    ['Como ideias e objetos circularam?', 'Rotas ligavam cidades da Ásia, da África e da Europa. Nelas circulavam mercadorias e também livros, técnicas e saberes. O edifício de Córdoba e um manuscrito em árabe mostram que essa circulação deixou vestígios de tipos diferentes. Nem toda pessoa que seguia o islã era árabe, e nem todo árabe era muçulmano.'],
  ],
  11: [
    ['Roma continuou a existir no Oriente', 'O Império Romano do Oriente, chamado por historiadores de Império Bizantino, tinha sua capital em Constantinopla. A cidade controlava uma passagem entre o mar Negro e o Mediterrâneo. Suas muralhas ajudam a entender por que era importante defendê-la.'],
    ['Justiniano e o poder imperial', 'No século VI, Justiniano ordenou a reunião e revisão de leis romanas e mandou reconstruir Santa Sofia. O mosaico de Ravena mostra o imperador em uma cerimônia representada com símbolos religiosos. Essas fontes ajudam a estudar a relação entre religião, governo e autoridade.'],
    ['Nem todos concordavam sobre as imagens', 'Nos séculos VIII e IX, houve conflitos sobre a veneração de imagens religiosas, os ícones. Períodos de rejeição à veneração se alternaram com sua retomada. O império sofreu outras mudanças territoriais e políticas até a conquista de Constantinopla pelos otomanos, em 1453.'],
  ],
  12: [
    ['Cidades e feiras cresceram', 'Em partes da Europa, novas plantações e técnicas ajudaram a aumentar a oferta de alimentos. Feiras ligaram trabalhadores, mercadores e compradores de diferentes regiões. As cidades ganharam atividades próprias, como produção de tecidos, administração, comércio e serviços.'],
    ['O que mudou com a Peste Negra?', 'Em meados do século XIV, a peste matou grande parte da população em muitas regiões. Deslocamentos e redes comerciais contribuíram para a propagação. Depois da epidemia, a falta de trabalhadores alterou salários e obrigações em alguns lugares, mas os efeitos não foram iguais em toda parte.'],
    ['O que as imagens ajudam a perguntar?', 'A iluminura da feira mostra bancas e a presença de um bispo, o que sugere que comércio e religião podiam dividir o mesmo espaço. A imagem de um enterro mostra outra situação coletiva. Para saber o preço da comida ou quantas pessoas morreram, precisaríamos de outros registros.'],
  ],
  13: [
    ['Por que cristãos foram à guerra no Oriente?', 'Em 1095, o papa Urbano II convocou uma expedição que ficou conhecida como Primeira Cruzada. Seus participantes tinham motivações diferentes: fé, expectativa de perdão, prestígio, terras ou alianças. Em 1099, cruzados tomaram Jerusalém e mataram parte de sua população.'],
    ['O conflito durou mais que uma expedição', 'Campanhas e deslocamentos continuaram por gerações. Saladino derrotou forças cruzadas em Hattin e retomou Jerusalém em 1187. As cruzadas também atingiram comunidades judaicas e outros cristãos; os grupos envolvidos não formavam dois blocos simples e unidos.'],
    ['Guerra e contato podiam ocorrer juntos', 'As expedições provocaram mortes e deslocamentos, enquanto algumas rotas de comércio e de contato foram mantidas ou ampliadas. Uma imagem produzida depois de uma batalha pode destacar heróis escolhidos pelo autor. O mapa responde a outra pergunta: por onde os grupos passaram e que territórios disputaram?'],
  ],
  14: [
    ['Como reis ampliaram seu poder?', 'Na passagem da Idade Média para a Moderna, alguns reis consolidaram tribunais, cobraram impostos e juntaram forças militares sob seu comando. Para fazer isso, precisavam negociar com nobres, autoridades religiosas, cidades e grupos que podiam emprestar dinheiro.'],
    ['Nem toda monarquia seguiu o mesmo caminho', 'Na Inglaterra, a Magna Carta de 1215 registrou limites e obrigações negociados entre o rei e parte da nobreza. Na França, guerras e disputas dinásticas influenciaram a afirmação da Coroa. Na Península Ibérica, o casamento de Isabel e Fernando aproximou Castela e Aragão sem apagar de imediato as instituições de cada reino.'],
    ['O que significa centralizar?', 'Centralizar não é deixar o rei livre para fazer qualquer coisa. É deslocar parte das decisões para uma autoridade comum. Um acordo escrito, um retrato oficial e uma aliança familiar mostram mecanismos diferentes desse processo.'],
  ],
  15: [
    ['Por que se fala em Renascimentos?', 'Entre os séculos XIV e XVI, artistas e estudiosos europeus retomaram obras da Antiguidade e experimentaram novas maneiras de representar o mundo. Isso aconteceu em diferentes cidades e períodos. A ideia de renascimento não significa que a produção intelectual tivesse desaparecido na Idade Média.'],
    ['Observar e experimentar', 'Humanistas estudaram línguas, história e filosofia. Artistas investigaram perspectiva e proporção: Rafael organiza o espaço em A Escola de Atenas, e Leonardo estuda o corpo no Homem Vitruviano. A cúpula de Florença mostra como problemas de construção também exigiam experimentação.'],
    ['Quem pagava por essas obras?', 'Governos urbanos, famílias ricas e a Igreja encomendavam obras. Esse apoio é chamado mecenato. Um artista podia usar novas técnicas e, ao mesmo tempo, produzir imagens de tema religioso ou escolher assuntos que interessavam a quem pagava a encomenda.'],
  ],
  16: [
    ['Por que navegar mais longe?', 'Nos séculos XV e XVI, governantes e comerciantes europeus procuraram rotas para alcançar mercados e produtos como especiarias. As viagens dependiam de financiamento, portos e conhecimentos de navegação acumulados em diferentes sociedades.'],
    ['Mapas, instrumentos e embarcações', 'Navegadores combinavam experiência com cartas náuticas e instrumentos como o astrolábio. A observação de astros ajudava a estimar a latitude. O planisfério de Cantino mostra informações reunidas por navegadores e cartógrafos, mas também revela os interesses daqueles que queriam controlar novas rotas.'],
    ['As conexões tiveram custos', 'As rotas ligaram mercados e sociedades do Atlântico, do Índico e do Pacífico de novas maneiras. A expansão também envolveu conquista, epidemias, ocupação de terras indígenas e tráfico de pessoas escravizadas. Seus efeitos foram diferentes para comerciantes, governantes, trabalhadores e comunidades atingidas.'],
  ],
  17: [
    ['O que foi o absolutismo?', 'Alguns reis europeus buscaram concentrar decisões sobre impostos, guerra e administração. Defensores do direito divino diziam que a autoridade do monarca vinha de Deus. Mas o rei ainda dependia de funcionários, nobres e negociações para transformar ordens em ações.'],
    ['A corte tornava o poder visível', 'Luís XIV usou a corte francesa, o Palácio de Versalhes e retratos oficiais para marcar hierarquias. Roupas, gestos e lugares de destaque indicavam posições sociais. A imagem do rei apresentava uma ideia de autoridade, que pode diferir da forma como ela funcionava longe do palácio.'],
    ['Havia outras justificativas para o poder', 'Na Inglaterra, Thomas Hobbes argumentou que as pessoas podiam aceitar uma autoridade forte para viver com mais segurança. Sua justificativa parte de um acordo e não é igual ao direito divino. A comparação mostra que autores e governantes davam razões variadas para defender a concentração de poder.'],
  ],
  18: [
    ['O que Lutero criticava?', 'Em 1517, Martinho Lutero divulgou teses que criticavam, entre outros pontos, a venda associada às indulgências, ligadas ao perdão de penas religiosas. As discussões cresceram com o uso de livros e panfletos impressos. Delas surgiram diferentes igrejas protestantes.'],
    ['As Reformas seguiram caminhos diferentes', 'João Calvino ajudou a organizar uma comunidade reformada em Genebra. Na Inglaterra, a ruptura de Henrique VIII com Roma envolveu poder político e sucessão, além da religião. Não houve uma única Reforma com as mesmas ideias e as mesmas causas em todos os lugares.'],
    ['Como a Igreja Católica respondeu?', 'O Concílio de Trento reafirmou doutrinas e definiu mudanças na formação de padres e na disciplina religiosa. Redes de ensino e missões se expandiram. As reformas católica e protestantes mudaram instituições, educação e a vida de muitas comunidades na Europa e nas Américas.'],
  ],
  19: [
    ['O que se chama mercantilismo?', 'Entre os séculos XVI e XVIII, governos europeus interferiram no comércio para aumentar sua arrecadação e fortalecer o Estado. Alguns elevaram impostos sobre importações e estimularam manufaturas. Outros concederam a companhias o direito exclusivo de negociar em certas rotas.'],
    ['Como as colônias entravam nisso?', 'Em muitos casos, leis obrigavam colônias a comerciar com negociantes autorizados pela metrópole. Esse arranjo é chamado exclusivo colonial. Era vantajoso para alguns grupos, mas enfrentava concorrência, contrabando e negociações com agentes locais.'],
    ['Uma moeda não prova tudo', 'A moeda da Companhia Holandesa das Índias Orientais é um vestígio da atuação da empresa. Uma imagem de porto ajuda a pensar na infraestrutura do comércio. Para provar que uma companhia tinha monopólio, precisamos de um documento que mostre a concessão desse direito.'],
  ],
  20: [
    ['O que era um sistema colonial?', 'Potências europeias controlaram territórios nas Américas e buscaram dirigir sua produção e seu comércio. Açúcar, tabaco e minérios saíam para mercados distantes. Parte dessas relações era regulada pelo exclusivo colonial, que restringia com quem as colônias podiam comerciar.'],
    ['A produção dependia de pessoas', 'Em diversas áreas, colonizadores tomaram terras indígenas e impuseram formas de trabalho compulsório. O tráfico atlântico transportou à força milhões de africanos escravizados. Essas pessoas não foram apenas vítimas: preservaram saberes e construíram resistências, como negociações, fugas e formação de comunidades.'],
    ['Por que analisar a fonte?', 'O mapa apresenta uma visão simplificada das rotas atlânticas. O diagrama abolicionista do navio Brookes tem outro objetivo: denunciar a violência do transporte de pessoas. Uma rota mostra deslocamento; o diagrama ajuda a discutir as condições desse deslocamento.'],
  ],
  21: [
    ['O que separava rei e Parlamento?', 'Na Inglaterra do século XVII, a Coroa e o Parlamento disputavam quem podia cobrar impostos e definir políticas. Tensões religiosas agravaram o conflito. As guerras civis terminaram com a derrota e a execução de Carlos I, em 1649.'],
    ['Da República à volta da monarquia', 'Após a execução do rei, a Inglaterra passou por uma experiência republicana. Oliver Cromwell concentrou poderes durante o Protetorado. Em 1660, depois de sua morte e de novas disputas, a monarquia foi restaurada com Carlos II.'],
    ['O que mudou em 1688–1689?', 'Jaime II perdeu o trono durante a Revolução Gloriosa. Guilherme e Maria aceitaram a Declaração de Direitos de 1689, que reforçou os limites ao monarca e o papel do Parlamento. Essa mudança não criou voto universal: amplos grupos continuaram sem participação eleitoral.'],
  ],
  22: [
    ['De onde veio a mecanização?', 'Na segunda metade do século XVIII, a produção têxtil mudou em partes da Grã-Bretanha. A spinning jenny permitia fiar vários fios ao mesmo tempo. Máquinas a vapor, aperfeiçoadas por inventores como James Watt, passaram a mover equipamentos em diferentes atividades.'],
    ['O que mudou para os trabalhadores?', 'A fábrica reuniu máquinas e trabalhadores em um mesmo local. Horários e ritmos passaram a ser controlados de perto pelos empregadores. Mulheres e crianças também trabalhavam em muitas fábricas. Trabalhadores reagiram por meio de protestos, associações e campanhas por melhores condições.'],
    ['As cidades mudaram junto', 'Manchester cresceu como centro industrial. Construções, chaminés, moradias e transportes ocuparam novos espaços. Uma pintura pode mostrar essa paisagem, mas não revela com precisão salário e jornada. Para responder a essas perguntas, vale comparar a imagem com registros de trabalho e relatos operários.'],
  ],
  23: [
    ['Por que questionar tradições?', 'Pensadores iluministas do século XVIII valorizavam o debate, a investigação e a crítica. Eles discordavam entre si sobre religião, riqueza e política. Muitos, porém, perguntavam por que uma autoridade deveria ser obedecida e como o poder poderia ser limitado.'],
    ['Como essas ideias circulavam?', 'Livros, periódicos e debates faziam as ideias circular. A Encyclopédie reuniu textos sobre artes, ciências e ofícios. Montesquieu discutiu a separação de funções do Estado para evitar abusos. A leitura de um autor é mais útil quando se identifica o problema que ele queria resolver.'],
    ['Quando o rei desejava reformar', 'Monarcas como Catarina II da Rússia mantinham contatos com pensadores e adotavam algumas reformas. Porém, ampliar escolas ou modernizar leis não significava repartir o poder. A expressão despotismo esclarecido descreve essa combinação de reforma e concentração de autoridade.'],
  ],
  24: [
    ['Por que as colônias protestaram?', 'A Grã-Bretanha tentou aumentar a arrecadação sobre suas colônias na América do Norte. Alguns colonos alegavam que não deveriam pagar impostos decididos por um Parlamento em que não tinham representação. A Festa do Chá de Boston, em 1773, foi uma forma de protesto.'],
    ['Da independência a um novo governo', 'Em 1776, representantes das Treze Colônias declararam independência. A luta continuou até o reconhecimento britânico em 1783. A Constituição de 1787 organizou um governo federal e dividiu competências entre União e estados.'],
    ['Quem participou dos novos direitos?', 'A ideia de igualdade conviveu com a escravidão, a exclusão política das mulheres e a expansão sobre terras indígenas. A pintura de Trumbull apresenta representantes reunidos; não mostra todos que lutaram ou foram afetados pelo processo. Essa ausência é uma pista para ampliar a pesquisa.'],
  ],
  25: [
    ['Por que a Revolução começou?', 'Em 1789, a monarquia francesa enfrentava dívidas, alta do preço dos alimentos e resistência a mudanças nos impostos. Representantes do Terceiro Estado desafiaram os privilégios da nobreza e do clero. Protestos populares, como a tomada da Bastilha, ampliaram o alcance da crise.'],
    ['Direitos e participação', 'A Declaração dos Direitos do Homem e do Cidadão afirmou princípios como liberdade e igualdade perante a lei. Mulheres marcharam a Versalhes e participaram de mobilizações, mas não receberam os mesmos direitos políticos que os homens. O que é declarado numa lei pode ser diferente de quem consegue exercer seus direitos.'],
    ['Da monarquia à república', 'O processo mudou de rumo várias vezes. A República foi proclamada em 1792. Guerra, pressões populares e disputas internas contribuíram para a radicalização e a repressão. A Revolução difundiu debates sobre cidadania, mas não trouxe uma solução única para desigualdades e conflitos.'],
  ],
  26: [
    ['Como Napoleão chegou ao governo?', 'Em 1799, Napoleão participou de um golpe que encerrou o Diretório e iniciou o Consulado. Em 1804, tornou-se imperador. O governo preservou resultados da Revolução, como a igualdade civil para homens, ao mesmo tempo que restringiu a oposição e a participação política.'],
    ['Leis e guerras', 'O Código Civil organizou regras sobre família, propriedade e contratos, mantendo desigualdades entre homens e mulheres. Napoleão expandiu sua influência pela Europa e tentou limitar o comércio britânico com o Bloqueio Continental. As políticas europeias tiveram efeitos fora do continente, como a transferência da corte portuguesa para o Brasil.'],
    ['Por que o Império terminou?', 'A resistência em territórios ocupados e a campanha desastrosa na Rússia enfraqueceram Napoleão. Depois de ser afastado, ele voltou brevemente ao poder. Em 1815, foi derrotado em Waterloo. A pintura da coroação e a imagem da batalha mostram momentos que precisam ser explicados por fontes diferentes.'],
  ],
  27: [
    ['O que as potências queriam reorganizar?', 'Em 1814 e 1815, diplomatas europeus se reuniram em Viena para reorganizar territórios e governos após as guerras napoleônicas. Grã-Bretanha, Áustria, Rússia e Prússia tiveram grande influência; a França derrotada também participou das negociações.'],
    ['Equilíbrio e restauração', 'Os participantes buscavam evitar que um Estado dominasse o continente. Algumas dinastias voltaram ao poder, e fronteiras mudaram. O mapa registra essas decisões, mas não informa o que as populações governadas pensavam sobre elas.'],
    ['Por que o acordo não encerrou as disputas?', 'Demandas de liberais por constituições e de nacionalistas por autonomia continuaram. O acordo contribuiu para certa estabilidade entre grandes potências, mas não eliminou revoltas. As ondas revolucionárias de 1830 e 1848 mostram a distância entre o projeto de Viena e as vontades de muitos grupos.'],
  ],
  28: [
    ['Revoluções de 1830', 'Na França, Carlos X tentou restringir liberdades e a imprensa. Levantes em Paris derrubaram seu governo. Luís Filipe tornou-se rei, mas a participação eleitoral continuou restrita. O quadro de Delacroix usa uma figura simbólica para representar a liberdade: ele não é uma fotografia do acontecimento.'],
    ['A onda de 1848', 'Em 1848, protestos se espalharam por diferentes regiões da Europa. Alguns grupos queriam constituições e eleições. Outros exigiam trabalho, melhores condições de vida ou autonomia nacional. Na França surgiu uma nova república; em Frankfurt, reuniu-se uma assembleia para discutir a unidade alemã.'],
    ['Quem queria que mudança?', 'Liberais, trabalhadores e nacionalistas podiam agir juntos contra um governo e depois discordar sobre o que fazer. Para entender uma revolução, pergunte quem participou, o que cada grupo queria e quem conseguiu influenciar as decisões.'],
  ],
  29: [
    ['Por que unir territórios?', 'Em meados do século XIX, os territórios de língua e cultura italianas e alemãs estavam divididos em vários Estados. Nacionalistas defendiam a ideia de uma comunidade política mais ampla. Porém, os projetos de união disputavam quem governaria, quais fronteiras seriam adotadas e que grupos teriam poder.'],
    ['Dois caminhos de unificação', 'Na Itália, o Reino do Piemonte-Sardenha usou guerra e diplomacia; Garibaldi mobilizou voluntários no sul. O Reino da Itália foi proclamado em 1861 e incorporou Roma em 1870. No espaço alemão, a Prússia liderou a unificação por meio de alianças e guerras. Em 1871, foi proclamado o Império Alemão.'],
    ['O que mudou no mapa da Europa?', 'Surgiram Estados mais fortes e se alterou o equilíbrio entre as potências. Observe quem ocupa o centro das pinturas da unificação. Essas cenas destacam governantes ou comandantes, mas revelam pouco sobre o que pensavam as populações dos territórios reunidos.'],
  ],
  30: [
    ['O que levou à guerra?', 'Antes de 1914, potências europeias disputavam territórios e mercados e faziam acordos militares entre si. O assassinato do arquiduque Francisco Ferdinando em Sarajevo desencadeou uma crise diplomática. A guerra foi resultado de decisões políticas e rivalidades acumuladas, não de um único atentado.'],
    ['Como a guerra mudou a vida?', 'Em partes da frente ocidental, soldados passaram longos períodos em trincheiras. A guerra exigiu produção contínua de alimentos, veículos e munições. Muitas mulheres ocuparam postos industriais, enquanto famílias sofreram com mortes, falta de produtos e mudanças no cotidiano.'],
    ['O que aconteceu no fim?', 'O armistício encerrou os combates em 1918. O Tratado de Versalhes, em 1919, impôs condições à Alemanha. O fim dos impérios e a reorganização de fronteiras criaram novos Estados e também novas tensões. A fábrica, a trincheira e o tratado mostram escalas diferentes da mesma guerra.'],
  ],
  31: [
    ['Fevereiro e Outubro foram a mesma revolução?', 'Não. Em 1917, protestos e a crise da Primeira Guerra Mundial levaram à abdicação do czar, na Revolução de Fevereiro. Um governo provisório assumiu, enquanto conselhos de trabalhadores e soldados também ganharam força. Em Outubro, os bolcheviques derrubaram o governo provisório.'],
    ['O que ocorreu depois de tomar o poder?', 'Os bolcheviques enfrentaram oposição e uma guerra civil. A propaganda buscou mobilizar apoiadores e representar os adversários. O cartaz de El Lissitzky usa formas geométricas e cores para tomar posição, enquanto uma fotografia de manifestação registra participantes em um momento específico.'],
    ['Da guerra à reorganização econômica', 'Com a produção abalada, o governo adotou em 1921 a Nova Política Econômica, que permitiu alguma atividade privada e comércio, mantendo setores estratégicos sob controle estatal. A União Soviética foi criada em 1922. A revolução mudou o governo, mas reorganizar o país levou mais tempo.'],
  ],
  32: [
    ['Como esses regimes chegaram ao poder?', 'Após a Primeira Guerra, crises sociais e medo de revoluções favoreceram movimentos autoritários. Mussolini tornou-se chefe do governo italiano em 1922. Na Alemanha, a crise econômica e a ação de elites conservadoras contribuíram para a nomeação de Hitler como chanceler em 1933.'],
    ['O que tinham em comum? Em que diferiam?', 'Fascismo e nazismo reprimiram a oposição, usaram a propaganda e glorificaram a autoridade do líder. O racismo e o antissemitismo eram centrais ao nazismo. O fascismo italiano também praticou violência colonial e promulgou leis racistas, especialmente a partir de 1938.'],
    ['Propaganda e lei eram instrumentos de poder', 'Concentrações públicas produziam uma imagem de apoio e unidade. As Leis de Nuremberg de 1935 retiraram direitos de pessoas judias e transformaram a discriminação em política de Estado. Ao comparar as fontes, pergunte quem produziu a imagem, o que tentou mostrar e quem sofreu os efeitos das decisões.'],
  ],
  33: [
    ['Por que foi uma guerra mundial?', 'Na Europa, a invasão alemã da Polônia em 1939 levou Reino Unido e França a declarar guerra. Na Ásia, Japão e China já estavam em guerra desde 1937. Quando os conflitos se conectaram, frentes de combate e ocupações envolveram países da Europa, da Ásia, da África, das Américas e da Oceania.'],
    ['O Holocausto', 'A Alemanha nazista e seus colaboradores perseguiram e assassinaram cerca de seis milhões de judeus. Pessoas roma e sinti e outros grupos também foram perseguidos e assassinados. Auschwitz-Birkenau é um dos lugares que documentam o genocídio. A fotografia do lugar não substitui testemunhos, documentos e dados sobre as vítimas.'],
    ['O mundo em 1945', 'A derrota da Alemanha aconteceu na Europa em maio; o Japão se rendeu meses depois, após a entrada soviética na guerra contra o Japão e os bombardeios atômicos de Hiroshima e Nagasaki. A ONU foi criada para promover cooperação e evitar novas guerras. Sua criação ajuda a discutir o que os países tentaram aprender com o conflito.'],
  ],
  34: [
    ['Por que se chama Guerra Fria?', 'Após 1945, Estados Unidos e União Soviética competiram por influência e lideraram blocos com alianças políticas, militares e econômicas. As duas potências evitaram uma guerra direta entre si, mas participaram ou apoiaram conflitos armados em países como Coreia, Vietnã e Afeganistão.'],
    ['Como a rivalidade aparecia no cotidiano?', 'O Muro de Berlim restringiu a passagem entre as partes oriental e ocidental da cidade. Em 1962, a instalação de mísseis soviéticos em Cuba desencadeou uma crise internacional. A corrida espacial foi outra disputa: os Estados Unidos usaram a chegada à Lua para mostrar capacidade tecnológica.'],
    ['Como terminou?', 'Movimentos sociais, dificuldades econômicas e reformas nos países do leste europeu enfraqueceram governos aliados da União Soviética. O Muro de Berlim caiu em 1989, e a União Soviética se dissolveu em 1991. Nenhuma dessas datas torna todos os conflitos anteriores ou posteriores iguais.'],
  ],
  35: [
    ['Quem conduziu as independências?', 'Movimentos africanos e asiáticos contestavam o domínio colonial antes da Segunda Guerra Mundial. Depois de 1945, o enfraquecimento de potências europeias e pressões internacionais abriram novas possibilidades. Trabalhadores, líderes políticos, estudantes e comunidades locais agiram de maneiras diversas.'],
    ['Houve mais de um caminho', 'Na Índia, a Marcha do Sal desafiou o domínio britânico por meio de desobediência civil. A independência de 1947 veio acompanhada da partilha e de deslocamentos violentos. Na Argélia, houve guerra contra a França antes do referendo de 1962. A cédula da consulta não revela sozinha os conflitos que a precederam.'],
    ['Independência não encerra todos os problemas', 'Na Conferência de Bandung, em 1955, países africanos e asiáticos buscaram cooperação e espaço nas relações internacionais. Governos recém-independentes também enfrentaram desigualdades, fronteiras herdadas e dependência econômica. Nem todos se alinharam às mesmas potências durante a Guerra Fria.'],
  ],
  36: [
    ['O projeto português de navegação', 'Portugal patrocinou viagens pela costa africana e buscou alcançar mercados do Índico. Navegadores ajustavam rotas com ajuda de cartas náuticas e de informações de diferentes povos. Em 1498, a expedição de Vasco da Gama chegou a Calicute, uma cidade integrada a redes comerciais que já existiam.'],
    ['Uma linha no mapa não dá posse automática', 'No Tratado de Tordesilhas, de 1494, Portugal e Castela concordaram em separar áreas que pretendiam controlar por uma linha no Atlântico. O acordo expressava interesses das coroas ibéricas. Povos indígenas e outras populações que já viviam nos territórios reivindicados não participaram da decisão.'],
    ['Da viagem à ocupação', 'Em 1500, a expedição de Cabral chegou à costa do atual Brasil. A ocupação colonial aconteceu ao longo do tempo, com alianças e conflitos. Uma pintura posterior sobre a chegada portuguesa pode destacar navegadores; compare esse foco com o que sabemos sobre sociedades que já ocupavam aquelas terras.'],
  ],
  37: [
    ['Como a produção colonial se organizou?', 'Em partes do litoral, engenhos de açúcar reuniam plantações e instalações de processamento. Comerciantes e proprietários lucravam com a exportação. No fim do século XVII e no século XVIII, a mineração estimulou o crescimento de povoações e rotas no interior.'],
    ['Quem trabalhou e quem resistiu?', 'Colonizadores forçaram povos indígenas a trabalhar em diversas regiões e recorreram cada vez mais à escravização de africanos e seus descendentes. Apesar da violência, esses grupos defenderam territórios, mantiveram tradições, negociaram e organizaram resistências. Palmares foi um conjunto de comunidades quilombolas enfrentado por forças coloniais.'],
    ['Três formas de representar a colônia', 'Uma paisagem de Frans Post mostra a região a partir de um olhar europeu. Um mapa registra como cartógrafos representavam o território. A aquarela de Carlos Julião sobre uma coroação em festa mostra a presença cultural negra. Nenhuma dessas fontes fala por todas as pessoas retratadas.'],
  ],
  38: [
    ['Por que a corte veio para o Brasil?', 'Em 1807, com o avanço de tropas napoleônicas sobre Portugal, a corte portuguesa partiu para a América. Chegou em 1808 e se instalou no Rio de Janeiro. Pela primeira vez, a sede do governo português passou a funcionar na América.'],
    ['O que mudou no comércio e na cidade?', 'O governo abriu os portos às nações amigas, permitindo comércio com outros países sob novas regras. Novas instituições foram criadas, e prédios da cidade foram adaptados para receber autoridades e servidores. Em 1815, o Brasil passou a integrar o Reino Unido de Portugal, Brasil e Algarves.'],
    ['O que permaneceu?', 'A mudança trouxe oportunidades a comerciantes e funcionários, mas não encerrou a escravidão nem distribuiu os benefícios de forma igual. Compare o documento da abertura dos portos com uma cena urbana. Eles registram decisões e experiências distintas de uma mesma transformação.'],
  ],
  39: [
    ['Qual era a disputa entre Portugal e Brasil?', 'A Revolução Liberal do Porto, em 1820, levou à convocação das Cortes portuguesas. D. João VI voltou a Portugal e deixou Pedro como regente no Brasil. Quando as Cortes exigiram que Pedro também voltasse, grupos que defendiam manter a autonomia estimularam sua permanência, anunciada no Dia do Fico em 1822.'],
    ['A independência aconteceu em toda parte ao mesmo tempo?', 'A ruptura foi declarada em 1822, mas houve conflitos em várias províncias. Na Bahia, combatentes como Maria Quitéria participaram da luta, concluída ali em julho de 1823. No Rio de Janeiro, Maria Leopoldina participou das decisões políticas durante a ausência de Pedro.'],
    ['Quem a pintura coloca no centro?', 'Pedro Américo destacou D. Pedro às margens do Ipiranga. Georgina de Albuquerque representou Maria Leopoldina em uma reunião do Conselho de Estado. As duas obras foram feitas depois dos acontecimentos. A independência mudou a ligação com Portugal, mas manteve a escravidão e grandes desigualdades.'],
  ],
  40: [
    ['Como o Império se organizou?', 'D. Pedro I tornou-se imperador em 1822. Depois de dissolver a Assembleia Constituinte, ele outorgou a Constituição de 1824. A carta criou o Poder Moderador, que dava ao imperador meios de intervir no funcionamento das demais instituições.'],
    ['Por que houve oposição?', 'A Confederação do Equador contestou a centralização e foi reprimida. No sul, o Império enfrentou a Guerra da Cisplatina. A separação da Cisplatina levou à formação do Uruguai. As duas situações mostram que a autoridade imperial enfrentava resistências nas províncias e nas fronteiras.'],
    ['Por que Pedro I abdicou?', 'Dificuldades econômicas, conflitos políticos e perda de apoio aumentaram a pressão sobre o imperador. Ele abdicou em 1831. Seu filho era criança, e o governo passou a regentes. Compare a cerimônia de coroação com a Constituição: uma expressa autoridade em imagens, a outra registra regras do poder.'],
  ],
  41: [
    ['Por que houve regentes?', 'Depois da abdicação de D. Pedro I em 1831, seu filho não tinha idade para governar. Regentes administraram o Império. O Ato Adicional de 1834 criou assembleias legislativas provinciais, mas a divisão de poder entre as províncias e o governo central continuou em disputa.'],
    ['Por que as revoltas foram diferentes?', 'Na Cabanagem, no Pará, grupos populares participaram de uma luta pelo controle político provincial. Na Farroupilha, no Sul, lideranças regionais e grupos sociais diferentes se mobilizaram, com interesses que nem sempre coincidiam. Comparar essas revoltas ajuda a evitar a ideia de que todas defendiam a mesma proposta.'],
    ['O que foi a Maioridade?', 'Em 1840, Pedro II foi declarado maior de idade aos 14 anos. Parte dos políticos acreditava que sua posse ajudaria a estabilizar o governo. A medida encerrou as Regências, mas não resolveu de imediato os conflitos regionais nem as desigualdades do Império.'],
  ],
  42: [
    ['O café e o trabalho', 'O café ganhou importância nas exportações brasileiras no século XIX. Muitas fazendas dependiam do trabalho escravizado. A lei de 1850 reprimiu o tráfico atlântico, mas a escravidão e o comércio interno de pessoas continuaram por décadas.'],
    ['Guerra, política e abolição', 'A Guerra do Paraguai mobilizou o Brasil e outros países entre 1864 e 1870. Enquanto isso, pessoas escravizadas e livres construíam resistências e campanhas pela abolição. Em 1888, a Lei Áurea encerrou a escravidão legal, depois de anos de ações de grupos abolicionistas e da população negra.'],
    ['Por que a liberdade legal não bastava?', 'A Lei Áurea não criou medidas de acesso à terra, emprego ou educação para a população liberta. Uma fotografia de fazenda ajuda a discutir o trabalho anterior à lei. Para saber o que mudou nas décadas seguintes, precisamos consultar registros e relatos de pessoas libertas e seus descendentes.'],
  ],
  43: [
    ['Quem proclamou a República?', 'Em 1889, setores militares e civis derrubaram a monarquia e proclamaram a República. A mudança não trouxe voto para todas as pessoas. Mulheres e analfabetos, por exemplo, continuaram excluídos. A pintura de Benedito Calixto destaca lideranças militares e deixa pouco espaço para outros grupos.'],
    ['Como o poder funcionava na Primeira República?', 'O governo federal negociava apoio com lideranças estaduais. No interior, chefes locais podiam controlar empregos, favores e votos, gerando relações conhecidas como coronelismo. O poder também foi contestado: a comunidade de Canudos, na Bahia, enfrentou expedições do governo e foi destruída em 1897.'],
    ['Modernização para quem?', 'No início do século XX, obras mudaram o centro do Rio de Janeiro. A Avenida Central e o Teatro Municipal eram símbolos públicos de progresso. Demolições e remoções também afetaram moradores pobres. Uma fotografia do teatro e uma fotografia de Canudos mostram experiências muito diferentes da República.'],
  ],
  44: [
    ['Como Vargas chegou ao governo?', 'A crise da Primeira República e a disputa eleitoral de 1930 levaram à deposição de Washington Luís. Getúlio Vargas assumiu o governo e passou a centralizar decisões. O cartaz eleitoral mostra como Vargas procurou se apresentar antes de assumir; a fotografia de 1930 registra outro momento.'],
    ['O Estado Novo foi uma ditadura', 'Em 1937, Vargas fechou o Congresso e iniciou o Estado Novo, que durou até 1945. O governo censurou a imprensa e divulgou sua própria imagem. O Departamento de Imprensa e Propaganda ajudou a controlar o que era publicado e a promover o regime.'],
    ['Direitos trabalhistas e limites', 'A Consolidação das Leis do Trabalho, de 1943, reuniu normas sobre direitos e relações de trabalho. Muitos trabalhadores rurais e domésticos ficaram inicialmente fora dessas garantias. A carteira de trabalho mostra o registro de um vínculo formal. Trabalhadores também fizeram reivindicações: os direitos não foram apenas uma concessão do governo.'],
  ],
  45: [
    ['A redemocratização de 1946', 'Depois do Estado Novo, o Brasil voltou a ter eleições presidenciais e uma nova Constituição. Entre 1946 e 1964, partidos e movimentos discutiram como o país deveria crescer e quais direitos deveriam ser ampliados. A participação aumentou, mas o voto ainda tinha restrições.'],
    ['O que Brasília representava?', 'Juscelino Kubitschek investiu em estradas, indústria e energia. A construção de Brasília fazia parte desse projeto e levou a capital para o interior em 1960. A fotografia da obra mostra um projeto do governo que também dependeu de trabalhadores vindos de várias regiões.'],
    ['Por que houve crise antes de 1964?', 'Depois da renúncia de Jânio Quadros, João Goulart assumiu em meio a uma disputa sobre sua posse e seus poderes. Ele defendia reformas de base, discutidas no Comício da Central em 1964. Houve apoio e oposição às reformas. A crise terminou com o golpe que derrubou o governo constitucional.'],
  ],
  46: [
    ['O que aconteceu em 1964?', 'Militares, com apoio de setores civis, derrubaram o presidente João Goulart. O novo regime limitou direitos, cassou mandatos e perseguiu opositores. A ruptura foi um golpe porque afastou um governo constitucional por fora das regras de sucessão previstas.'],
    ['O que mudou com o AI-5?', 'Em 1968, o Ato Institucional nº 5 ampliou os poderes do Executivo, permitiu o fechamento do Congresso e suspendeu garantias em casos definidos pelo regime. Censura, tortura, mortes e desaparecimentos fazem parte da história da repressão. Houve resistência de estudantes, artistas, trabalhadores e outros grupos.'],
    ['A abertura foi resultado de disputas', 'Nos anos finais, mobilizações por anistia, direitos e eleições diretas pressionaram o governo. A Lei da Anistia, de 1979, permitiu o retorno de exilados e gerou debates sobre responsabilização por crimes da ditadura. O governo civil retornou em 1985, mas questões de memória e justiça continuaram.'],
  ],
  47: [
    ['Como a democracia foi reconstruída?', 'A campanha Diretas Já, em 1983 e 1984, mobilizou pessoas por eleições presidenciais diretas. A mudança não foi aprovada naquele momento, e a eleição de 1985 ainda foi indireta. A mobilização social continuou e vários grupos participaram das discussões sobre uma nova Constituição.'],
    ['Por que a Constituição de 1988 é importante?', 'A Constituição ampliou garantias, como direitos políticos, proteção social e reconhecimento de direitos territoriais indígenas. Sua promulgação marcou a redemocratização. Ter um direito escrito é importante, mas o seu cumprimento depende de políticas, instituições e ação da sociedade.'],
    ['Que desafios vieram depois?', 'A inflação alta afetava salários e preços. Em 1994, o Plano Real trouxe uma nova moeda e ajudou a estabilizar os preços. Ao longo das décadas seguintes, o país viveu disputas sobre desigualdade, participação social e funcionamento das instituições. A democracia pode ser estudada pelas conquistas e pelos conflitos que ela precisa administrar.'],
  ],
};
