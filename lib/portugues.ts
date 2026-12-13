import { story } from "./story"

const textos = [
  {
    title: "A tampa",
    place: "Cobertura · 23.08",
    voice: "Tem alguém aí em cima? A água do terraço está pingando na minha cozinha de novo.",
    opening:
      "Na véspera da demolição, alguém bateu três vezes na tampa da caixa-d’água.\n\nVocê estava de pé sobre ela.\n\nVocê levantou um pé. A quarta pancada subiu pelo outro. Vinte andares abaixo, o último ônibus suspirou junto ao meio-fio e partiu sem você.",
    walk: "Você segue as pegadas molhadas até a beira do terraço.",
    witness:
      "A esta altura, o Edifício Véspera devia estar vazio. Seu trabalho é confirmar isso no papel. Seu chefe lhe deu um lápis, um livro de registro em branco e uma chave que não abre nada.\n\nUma placa de latão sob a caixa indica a ordem da vistoria. Alguém usou o verso para marcar pontos.",
    paper:
      "COBERTURA / TESTE DE BATIDAS\n\n          NORTE 8\n OESTE 3     +     LESTE 1\n           SUL 6\n\nOlhe para o nascer do sol.\nFrente · esquerda · atrás · direita.",
    first: [
      "A escotilha tem quatro discos. Digite a sequência da vistoria.",
      "Cada número indica uma direção.",
      "Imagine que está de frente para o leste.",
      "A mão esquerda aponta para o norte. Atrás fica o oeste.",
    ],
    turn: "Você desce por um alçapão do tamanho de um jornal dobrado. Na metade da escada, sente cheiro de sabão. Uma manga de algodão molhada gruda no seu braço.\n\nÉ de uma camisa pendurada no vão. Uma criança bordou CASA na gola com linha verde. Você conhece aqueles pontos tortos. Foi você quem os fez.",
    walk2: "Um varal atravessa o concreto.",
    second:
      "Seis pregadores seguram tiras de fita. Os números perfurados contam letras a partir da costura. Uma seta a lápis aponta para CIMA. As palavras estão em inglês.\n\nSua mãe escrevia seu nome em tudo que você pudesse perder. Você pensa em perguntar o que houve com a camisa. Faz onze anos que não existe um número para onde ligar.",
    slip: "LAVANDERIA / costura à esquerda",
    last: [
      "O armário pede o nome em inglês da rede de tubos. Seis letras.",
      "Tire uma letra de cada tira.",
      "Conte da esquerda para a direita a partir de um.",
      "Comece embaixo e suba.",
    ],
    end: "O armário se abre para uma parede de interfones. Tiraram as etiquetas a vapor. Atrás de um fone há uma placa esmaltada com um algarismo romano, uma letra e uma leitura de pressão.\n\nVocê a devolve ao encaixe. Talvez haja outras.",
  },
  {
    title: "Prova invertida",
    place: "Câmara escura · 23.42",
    voice: "Deixei o negativo no suporte. Espere a luz atravessar.",
    opening:
      "A câmara escura já foi um berçário. Na porta, alguém desenhou com cuidado uma segunda coroa de raios pretos em volta de um sol de giz amarelo. A pia está cheia de fotografias.\n\nTodas mostram o mesmo prédio. O seu. Cada janela guarda um quadrado de meio-dia, embora seja quase meia-noite.",
    walk: "Uma faixa de luz branca cai entre duas portas.",
    witness:
      "O fotógrafo trabalhava para a companhia de habitação. Precisava provar quais janelas tinham sido emparedadas. Sobre cada cópia traçou uma grade transparente e numerou os quartos ocupados.\n\nNo visor, as três marcas só se alinham em um ângulo. Copie os símbolos na ordem impressa. O negativo era lido pelo verso.",
    paper:
      "CONTATO / invertido\n\n△  7     ○  2     □  5\n+  9     ◇  4     ×  1\n\nLeia o quadro alinhado\nda direita para a esquerda.",
    first: [
      "Ajuste os três dígitos do ampliador.",
      "Mova a imagem até as linhas coincidirem.",
      "Aparecem um círculo, um triângulo e um quadrado.",
      "Inverta a ordem e consulte a legenda.",
    ],
    turn: "A lâmpada esquenta sua mão. Entre dois prédios, uma mulher flutua no céu, suspensa pela longa exposição. Você inclina o papel. Ela está atrás de você, refletida na janela.\n\nTem os ombros caídos da sua mãe. Você se vira depressa demais. Uma bandeja cai com um estrondo.",
    walk2: "O revelador se espalha sob o rodapé.",
    second:
      "Sob a bandeja sobrevive uma fileira de inscrições. Cada par de palavras em inglês é uma dupla exposição. O fotógrafo riscava as letras comuns às duas palavras. Só lhe interessava o que a primeira tinha perdido.\n\nArquivava as cópias na ordem em que a luz chegava ao prédio, da mais cedo à mais tarde.",
    slip: "REGISTRO DE EXPOSIÇÃO",
    last: [
      "Em que superfície apareceu a mulher? Responda em inglês.",
      "Ordene pelos horários.",
      "Retire da primeira palavra as letras da segunda.",
      "GLOW perde LOW e sobra G. Continue em ordem cronológica.",
    ],
    end: "Atrás do vidro, um microfone de contato. O cabo entra direto num cano de água. Daqui dá para ouvir muita gente limpando a garganta ao mesmo tempo, como uma plateia esperando as luzes se apagarem.",
  },
  {
    title: "Linha cruzada",
    place: "Central · 00.16",
    voice: "Três chamadas. Sempre a mais aguda primeiro.",
    opening:
      "A central é do tamanho de um guarda-roupa. Você entra com os braços colados ao corpo. Três fios saem do chão. Cada um traz uma bandeirinha de papel com um nome diferente para o silêncio.\n\nO primeiro é Sossego. O segundo, Vago. O último, Pago.",
    walk: "A porta se fecha e os fios começam a cantar.",
    witness:
      "Sua mãe trabalhou aqui à noite por um tempo. Conseguia girar um prato na ponta do dedo e completar uma ligação com a mão livre. Aos domingos trazia você e um livro de colorir.\n\nO seletor ainda gira. Experimente os três canais. O contador da esquerda quebrou. O traçado fino é preciso.",
    paper:
      "TESTE DA CENTRAL\n\nConte os pulsos por frequência.\nDo agudo ao grave.\n\nUm canal tem eco.\nIgnore os retornos fracos.",
    first: [
      "Digite as três contagens na ordem de transmissão.",
      "Escute cada canal ou leia o traçado.",
      "O ponto pequeno é um eco.",
      "Comece em 880 Hz, depois 440 e 220.",
    ],
    turn: "Você desliga. A conversa continua nas obturações dos seus dentes.\n\n“Já deve estar dormindo”, diz uma mulher. “Leva pelos fundos.”\n\nVocê se lembra do desenho no teto de um armário. A longa descida. Sua mãe explicando por que o elevador não tinha botões por dentro.",
    walk2: "Em algum lugar, outro fone sai do gancho.",
    second:
      "Um técnico anotou palavras em inglês das linhas cruzadas. A central registrava cada chamada nas duas pontas. Risque as palavras que aparecem dos dois lados. Guarde as que ficaram sem par na ordem em que foram ditas.\n\nA central aceita iniciais.",
    slip: "HORA   ENVIO      RETORNO",
    last: [
      "Que espaço ficou de fora da lista da central?",
      "Procure pares no registro inteiro.",
      "Leia as iniciais sem par em ordem cronológica.",
      "A primeira palavra sem par começa com H.",
    ],
    end: "Há uma parede atrás da lista. Um pouco mais adiante, outra. Quando você encosta o ouvido na primeira, um lápis traça uma linha muito comprida na segunda.",
  },
  {
    title: "Papel vegetal",
    place: "Prancheta · 01.03",
    voice: "Dormíamos em turnos. Alguém precisava manter a mão na válvula.",
    opening:
      "Uma prancheta bloqueia a única saída. Quatro placas de vidro azul repousam na base. A primeira mostra a torre como foi vendida. A segunda, como foi construída. As outras parecem transparentes até você erguê-las contra a luz.\n\nA letra da sua mãe está por toda parte.",
    walk: "Você puxa a planta sobre a luz.",
    witness:
      "A cópia oficial e a da empreiteira discordam sobre a espessura das paredes. Desloque a folha vermelha até as cruzes dos cantos coincidirem com as claras.\n\nOs furos formam uma palavra em inglês. Leia cada linha antes de descer.",
    paper:
      "VÉSPERA / planta 04\n\nDuas cruzes · quatro aberturas\nTolerância de registro 0\n\nEscala real no verso.",
    first: [
      "Como a planta chama o espaço entre as paredes?",
      "Mova os dois eixos.",
      "Alinhe as cruzes, depois leia os círculos.",
      "Leia os dois círculos superiores primeiro.",
    ],
    turn: "A parede gira numa dobradiça de piano. No vão há uma mesinha, duas canecas e palavras cruzadas pela metade. O jornal é de amanhã.\n\nVocê reconhece a mesa. Serraram os pés para que você pudesse comer ali quando ainda não alcançava a janela.",
    walk2: "Faltam seis metros no corredor.",
    second:
      "No livro de contas, o arquiteto cobrava por metro quadrado. Os seis metros que faltam na largura atravessam toda a profundidade do andar. Só os três andares inferiores foram desenhados corretamente. Cada um dos demais tem a mesma faixa escondida.\n\nPagamento em dinheiro. Sob a assinatura, alguém escreveu “para dormir”.",
    slip: "LEVANTAMENTO / metros\n\n20 andares ao todo\nLargura externa      36\nLargura declarada    30\nProfundidade         18\nDuto comum          2 × 3\n\nDesconte um duto por faixa oculta.",
    last: [
      "Quantos metros quadrados habitáveis ficaram sem registro na torre inteira?",
      "Calcule a área em um andar.",
      "Desconte seis metros quadrados de duto por faixa.",
      "São dezessete andares com 108 menos 6 metros quadrados cada.",
    ],
    end: "Uma fileira de camas pequenas preenche o espaço ausente da planta. Cada cama traz o nome de um turno. Ao lado da menor alguém desenhou um sol com duas coroas de raios.",
  },
  {
    title: "Coluna d’água",
    place: "Bombas · 01.57",
    voice: "Tem ar na tubulação. Escute. Era ali que ficava a escada.",
    opening:
      "O piso desce até um quadrado de água preta em movimento. Acima, uma fileira de tubos de vidro atravessa o teto. Só os tubos foram espanados. Cada um contém um pouco de céu.\n\nVocê encosta as costas da mão na bomba. Ela acompanha seu pulso.",
    walk: "O cano contorna a base do elevador.",
    witness:
      "Na prateleira acima da água há uma maquete hidráulica de brinquedo. Alguém numerou as câmaras com dentes de leite. Cada comporta alimenta mais de uma câmara. As boias mostram a soma das colunas que chegam.\n\nEncontre a única combinação que leva todas as boias à marca vermelha. Leia as posições da esquerda para a direita.",
    paper:
      "MAQUETE / comportas A B C D\n\nI     A + B       7\nII    B + C       5\nIII   C + D       9\nIV    A + C       8\n\nCada comporta vai de 0 a 9.",
    first: [
      "Ajuste a maquete e copie as quatro posições.",
      "Compare as duas primeiras somas para descobrir quanto A excede C.",
      "A é dois a mais que C. Juntos somam oito.",
      "A vale cinco. Use as três primeiras somas para achar B, C e D.",
    ],
    turn: "A água baixa um palmo. Cem chaves de latão despontam sob a superfície. Uma linha verde curta liga cada chave à seguinte.\n\nVocê reconhece a linha antes de reconhecer a mão. É seu reflexo, tentando alcançar você.",
    walk2: "As chaves giram devagar na correnteza.",
    second:
      "Cada chave traz o número de um andar e uma letra. Uma placa explica o elevador noturno. Subia de cinco em cinco andares, recomeçando depois do vigésimo. O ascensorista começava pela chave de menor número e lia a letra antes de subir.\n\nUma volta inteira dava a senha. As demais chaves eram do elevador diurno.",
    slip: "ELEVADOR NOTURNO / armário B",
    last: [
      "Qual era a senha do elevador noturno?",
      "Use só os andares visitados.",
      "Comece em 02 e some cinco a cada parada.",
      "Leia 02, 07, 12 e 17.",
    ],
    end: "Atrás da bomba, um indicador de andar se acende pela primeira vez. Há duas escalas no mostrador. Uma mede a altura em metros. A outra, em anos.",
  },
  {
    title: "Imóvel desocupado",
    place: "Zeladoria · 03.28",
    voice: "Levaram os números das portas antes de levar as portas.",
    opening:
      "Quando as portas se abrem, vem um cheiro de café fervido até virar piche. Seis xícaras sobre uma toalha vermelha. Uma mulher passa uma pilha de fronhas vazias.\n\n“Até que enfim”, ela diz. “Sua mãe disse que você viria assim que ouvisse os canos.”\n\nVocê pergunta quem mais está ali. Ela olha para as xícaras.",
    walk: "O vapor levanta um canto do inventário.",
    witness:
      "Os últimos quatro moradores depuseram com nomes emprestados. A zeladora se lembra da ordem em que devolveram as chaves.\n\nA criança veio logo depois do alfaiate. O porteiro saiu antes do alfaiate. A enfermeira veio depois do porteiro e antes da criança. Ninguém devolveu duas chaves.",
    paper:
      "REGISTRO DE SAÍDA / chaves\n\nAlfaiate     6\nEnfermeira   8\nCriança      3\nPorteiro     1\n\nUma por pessoa.",
    first: [
      "Reconstitua a ordem das quatro chaves devolvidas.",
      "Considere o alfaiate e a criança um bloco.",
      "A enfermeira não pode separar o par.",
      "Primeiro o porteiro, depois a enfermeira.",
    ],
    turn: "A mulher pousa o ferro. Dentro de cada fronha há um quadradinho de papel.\n\n“Contavam as chaves”, ela diz. “Nunca contavam as pessoas. Uma cama, três turnos. Você tinha uma só sua. Sua mãe fez questão.”\n\nDo lado de fora, uma criança começa a contar de trás para a frente.",
    walk2: "Quatro lençóis no varal, impressos dos dois lados.",
    second:
      "Na frente de cada lençol há um nome. No verso, a ocupação declarada no depoimento. Sua mãe desenhou uma chave na margem. Embaixo escreveu “Tire de cada um de nós o que devolvemos”.\n\nA zeladora quer o nome da criança como aparece no registro original.",
    slip: "DEPOIMENTO / nomes emprestados\n\nEnfermeira   CAROLINA\nPorteiro     MARTA\nCriança      LUIZA\nAlfaiate     ISABEL\n\nLeia na ordem de saída.",
    last: [
      "O nome na sua primeira cama. Quatro letras.",
      "Use outra vez os números das chaves.",
      "O número escolhe uma letra do nome correspondente.",
      "O porteiro devolveu a chave 1. Pegue a primeira letra de MARTA.",
    ],
    end: "“Mali”, ela diz. Você não ouvia esse nome desde a morte da sua mãe.\n\nA zeladora dobra o registro num barquinho de papel e o põe na pia. “Deixamos o prédio para você. Agora é você quem decide o que fazer com ele.”",
  },
  {
    title: "A testemunha",
    place: "Térreo · 05.11",
    voice: "Quando a água sair, segure o microfone bem quieto.",
    opening:
      "Lá fora, a equipe de demolição toma café em copinhos plásticos. O encarregado olha o relógio. Falta pouco menos de uma hora.\n\nEntre você e a rua resta o instrumento que sua mãe construiu. Seis canos de cobre desembocam num gravador de fita barato. O sétimo termina num copo.",
    walk: "Você refaz o trajeto pelos quartos que visitou.",
    witness:
      "Seis placas esmaltadas, uma em cada parada. Cada placa traz uma posição, uma letra e uma leitura. Monte o painel na ordem de I a VI. O canal esquerdo recebe letras. O direito, pressão.\n\nSe esqueceu alguma, use o índice para voltar.",
    paper: "MATRIZ / canal esquerdo\n\nI   II   III   IV   V   VI\n_    _    _     _   _    _\n\nSomente letras.",
    first: [
      "Que instrução em inglês ela deixou no canal esquerdo?",
      "Volte à última sala de cada capítulo anterior.",
      "Os algarismos romanos dão as posições, qualquer que seja o percurso.",
      "A primeira letra está na central. A segunda, na cobertura.",
    ],
    turn: "O copo treme. Mil pequenos sons domésticos chegam de uma vez. Uma tampa cai, um bebê tosse, alguém vira uma página. Sua mãe passou os últimos anos de vida gravando todos os quartos que oficialmente não existiam.\n\nNo formulário, sob DESOCUPADO, há um único quadrado para marcar.",
    walk2: "A fita volta. A primeira batida se repete.",
    second:
      "A última gravação está do outro lado da fita. Mantenha as seis placas na ordem do painel. Leia as pressões de trás para a frente e subtraia cada uma do fundo de escala. Inclua o zero se o ponteiro chegar ao batente.\n\nO encarregado bate à porta. Três vezes. Você tem todo o tempo de que precisa.",
    slip: "MATRIZ / canal direito\n\nFUNDO DE ESCALA    9\n◀  VI   V   IV   III   II   I\n\nRegistre o ar acima da água.",
    last: [
      "Ajuste as seis agulhas para o complemento inverso.",
      "Use os números das mesmas placas.",
      "Leia de VI a I e subtraia cada valor de nove.",
      "As três primeiras pressões são 3, 2 e 1. Os complementos são 6, 7 e 8.",
    ],
    end: "Você encosta o microfone no copo. Sua voz sai de lá, pequenina, ensaiando os nomes de quem morava ali. Nas pausas, sua mãe sopra as respostas.\n\nNo verso da declaração de desocupação, você começa a escrever.",
  },
]
export const portugues = textos.map((o, i) => {
  const src = story[i]
  const lock = (fields: string[], answer: string) => ({ ask: fields[0], hints: fields.slice(1), answer })
  return {
    ...o,
    seal: src.seal,
    first: lock(o.first, src.first.answer),
    last: lock(o.last, src.last.answer),
    slip: [0, 1, 2, 4].includes(i)
      ? o.slip +
        src.slip
          .slice(src.slip.indexOf("\n"))
          .replace("Read each row left to right.", "Leia da esquerda para a direita.")
      : o.slip,
  }
})
