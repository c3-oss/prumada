export const roads = ["RDD", "RRRD", "DRD", "RDLD", "DDD", "LDR", "RUR"]
export const gates = [1, 3, 2, 3, 2, 2, 2]
export const starts = [
  [],
  [0, 0, 0, 0],
  [0, 0, 0, 0, 0],
  [0, 0, 0],
  [8, 0, 0],
  [0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0],
]
export const traces = ["03 · R", "06 · A", "01 · M", "05 · T", "02 · A", "07 · ✳", "04 · I"]
export const names = ["Luzia", "Bento", "Celina"]
export function edition(pt: boolean) {
  const t = (en: string, br: string) => (pt ? br : en)
  return [
    {
      title: t("The lid", "A tampa"),
      place: t("Roof", "Terraço"),
      time: "23.08",
      lines: [
        t("A wet heel. A bare toe. Another heel.", "Um calcanhar molhado. Um dedo nu. Outro calcanhar."),
        t(
          "You put one foot into the dark and the dark takes your weight.",
          "Você põe um pé no escuro e o escuro aguenta seu peso.",
        ),
        t(
          "The ladder goes on long after the wall runs out.",
          "A escada continua muito depois que a parede acaba.",
        ),
      ],
      pages: [
        t(
          "On the night before the demolition, someone knocked three times on the lid of the water tank.\n\nYou were standing on it.\n\nBy six you must certify that Edifício Véspera is empty. The city gave you a pencil, a sheet of carbon paper and a form with one square for each of the twenty floors.",
          "Na véspera da demolição, alguém bateu três vezes na tampa da caixa-d’água.\n\nVocê estava de pé sobre ela.\n\nAté as seis, você precisa atestar que o Edifício Véspera está vazio. A prefeitura lhe deu um lápis, uma folha de papel-carbono e um formulário com um quadrado para cada um dos vinte andares.",
        ),
        t(
          "Your mother taught you the game when you were small. One of you would knock from inside the cupboard. The other would answer on the same surfaces, starting with the last.\n\nThe iron lid sings. The wooden slat is dry. The pipe has a low, round voice.",
          "Sua mãe ensinou a brincadeira quando você era criança. Um de vocês batia de dentro do armário. O outro respondia nas mesmas superfícies, começando pela última.\n\nA tampa de ferro canta. A tábua é seca. O cano tem voz grave e redonda.",
        ),
        t(
          "The lid opens along a seam in the sentence. Below the water line a ladder is perfectly dry. A shirt hangs from the first rung. In its collar a child has stitched HOME in green thread.\n\nYou remember making the last stitch twice.",
          "A tampa se abre na costura da frase. Abaixo da linha da água, uma escada perfeitamente seca. Uma camisa pende do primeiro degrau. Na gola uma criança bordou CASA com linha verde.\n\nVocê se lembra de ter dado o último ponto duas vezes.",
        ),
        t(
          "Inside the shirt, a laundry ticket.\n\nLUZIA   ·   06.00   ·   one needle returned\n\nThe back is a strip of film.",
          "Dentro da camisa, um recibo de lavanderia.\n\nLUZIA   ·   06.00   ·   uma agulha devolvida\n\nO verso é uma tira de filme.",
        ),
      ],
      hints: [
        t(
          "Try the three materials before you put your ear to the lid.",
          "Experimente os três materiais antes de encostar o ouvido na tampa.",
        ),
        t("Read the knocks backwards.", "Leia as batidas de trás para a frente."),
        t("Pipe, lid, wood.", "Cano, tampa, tábua."),
      ],
    },
    {
      title: t("Afterimage", "Depois da luz"),
      place: t("Darkroom", "Câmara escura"),
      time: "23.42",
      lines: [
        t("You walk along the perforations.", "Você acompanha os furos do filme."),
        t("A woman leans into the next frame.", "Uma mulher se inclina para o quadro seguinte."),
        t("The developer spreads under the skirting board.", "O revelador se espalha sob o rodapé."),
        t("The drain carries a voice downstairs.", "O ralo leva uma voz para o andar de baixo."),
      ],
      pages: [
        t(
          "The nursery smells of vinegar. Three views of one wall hang above the bath. A note on the timer says to expose each plate for one beat per open eye. Too long and the wall closes again.",
          "O berçário cheira a vinagre. Três vistas da mesma parede pendem sobre a banheira. Um bilhete no relógio manda expor cada chapa por um pulso para cada olho aberto. Se demorar demais, a parede volta a fechar.",
        ),
        t(
          "The caretaker made little eyes in the emulsion. You remember peering out of one while a stranger counted the beds.",
          "A zeladora fez olhinhos na emulsão. Você se lembra de espiar por um deles enquanto um estranho contava as camas.",
        ),
        t(
          "The middle photograph was taken from inside the wall. In the last one the photographer is missing his reflection.",
          "A fotografia do meio foi tirada de dentro da parede. Na última, o fotógrafo perdeu o reflexo.",
        ),
        t(
          "Only two plates belong together. The architect drew a doorway in two halves, one at sunrise, the other after the last bus. The hinges have to meet.",
          "Só duas chapas formam um par. O arquiteto desenhou a porta em duas metades, uma ao nascer do sol, outra depois do último ônibus. As dobradiças precisam se encontrar.",
        ),
        t(
          "Behind the door a contact microphone feeds into a pipe. The night porter has left his key in the socket.\n\nBENTO   ·   14.00   ·   brass key\n\nThe room in the first photograph is occupied now.",
          "Atrás da porta um microfone de contato desemboca num cano. O porteiro deixou a chave no soquete.\n\nBENTO   ·   14.00   ·   chave de latão\n\nO quarto da primeira fotografia agora está ocupado.",
        ),
      ],
      hints: [
        t("Count only the eyes with pupils.", "Conte só os olhos com pupila."),
        t("Expose the three plates for 2, 3 and 1 beats.", "Exponha as três chapas por 2, 3 e 1 pulsos."),
        t("Print the first and last together.", "Imprima a primeira e a última juntas."),
      ],
    },
    {
      title: t("Party line", "Linha cruzada"),
      place: t("Exchange", "Central"),
      time: "00.16",
      lines: [
        t("The carpet swallows your footsteps.", "O tapete engole seus passos."),
        t("A wire is a corridor for one voice.", "Um fio é um corredor para uma voz."),
        t("Somebody else is breathing through your mouth.", "Outra pessoa respira pela sua boca."),
      ],
      pages: [
        t(
          "A wardrobe full of wires. On Sundays your mother sat inside it, a plate spinning on one finger, connecting callers with her free hand. The plate is still turning.",
          "Um armário cheio de fios. Aos domingos sua mãe se sentava lá dentro, um prato girando num dedo, completando ligações com a mão livre. O prato ainda gira.",
        ),
        t(
          "Three callers. Each asks for the sound somebody else makes. At the far end of each wire, listen until the caller hangs up. Then connect each caller to the requested line. Nobody can call themselves.",
          "Três chamadas. Cada pessoa pede o som que outra faz. Na ponta de cada fio, escute até a pessoa desligar. Depois ligue cada pessoa à linha pedida. Ninguém pode ligar para si.",
        ),
        t(
          "At the end of the wire you find a mouth without a face.",
          "Na ponta do fio você encontra uma boca sem rosto.",
        ),
        t(
          "The three voices occupy the same chair, eight hours apart. The last one signs the log.\n\nCELINA   ·   22.00   ·   iron\n\nBehind the switchboard someone is drawing a long line.",
          "As três vozes ocupam a mesma cadeira, com oito horas de intervalo. A última assina o livro.\n\nCELINA   ·   22.00   ·   ferro de passar\n\nAtrás da central alguém traça uma linha comprida.",
        ),
      ],
      hints: [
        t(
          "A sound comes first. Then a voice asks for a different sound.",
          "Primeiro vem um ruído. Depois, uma voz pede outro ruído.",
        ),
        t("Match steam to the iron and metal to the key.", "Associe vapor ao ferro e metal à chave."),
        t("Connect I to III, II to I, III to II.", "Ligue I a III, II a I, III a II."),
      ],
    },
    {
      title: t("Carbon paper", "Papel-carbono"),
      place: t("Drawing office", "Prancheta"),
      time: "01.03",
      lines: [
        t("The ruler stops six metres short.", "Faltam seis metros na régua."),
        t("The lead goes down. The pencil stays.", "O grafite desce. O lápis fica."),
        t("You step into the space between two copies.", "Você entra no espaço entre duas cópias."),
        t("Water runs uphill in the drawing.", "Na planta a água corre para cima."),
      ],
      pages: [
        t(
          "There are twenty floors on the form. The lift has twenty stops. Yet between the marks for twelve and thirteen the cable has worn smooth for the length of a room.",
          "O formulário tem vinte andares. O elevador tem vinte paradas. Mas entre as marcas do doze e do treze o cabo ficou liso pela extensão de um quarto.",
        ),
        t(
          "The contractor drew the bed on the front. The city printed the door on the back. Find the sheet that takes an impression, then bring it here.",
          "A empreiteira desenhou a cama na frente. A prefeitura imprimiu a porta no verso. Ache a folha que guarda a impressão e traga até aqui.",
        ),
        t(
          "Your pencil slips through a tear in the paper. Underneath, the missing copy. It stains your fingers blue.",
          "Seu lápis atravessa um rasgo no papel. Embaixo, a cópia perdida. Seus dedos ficam azuis.",
        ),
        t(
          "The shortest route to the bed crosses no ink. Press the square where the bed and the door occupy the same space.",
          "O caminho mais curto até a cama não cruza tinta. Pressione o quadrado onde cama e porta ocupam o mesmo espaço.",
        ),
        t(
          "The wall opens like a book. One little bed, cut short so that a child can see out of the window. On the headboard the letters M and I, with a strip of wood missing between them.",
          "A parede se abre como um livro. Uma caminha de pés serrados para uma criança ver pela janela. Na cabeceira as letras M e I, com uma lasca faltando no meio.",
        ),
      ],
      hints: [
        t("Take the carbon and return to the plan.", "Pegue o carbono e volte à planta."),
        t("Reflect the mark across both creases.", "Reflita a marca nas duas dobras."),
        t(
          "Fold both axes, then touch the bottom right cell in the next room.",
          "Dobre os dois eixos e toque a célula inferior direita na sala seguinte.",
        ),
      ],
    },
    {
      title: t("Head of water", "Coluna d’água"),
      place: t("Pump room", "Bombas"),
      time: "01.57",
      lines: [
        t("Your reflection takes the stairs ahead of you.", "Seu reflexo desce a escada primeiro."),
        t("The water drops a hand’s breadth.", "A água baixa um palmo."),
        t("Years pass between the floors.", "Anos passam entre os andares."),
      ],
      pages: [
        t(
          "The pumps have been dusted. Each tube contains a little sky. Two floats hang at the same height, just out of reach. Between them a green thread runs through the bow of a key.",
          "Tiraram o pó das bombas. Cada tubo contém um pouco de céu. Duas boias pendem na mesma altura, quase ao alcance da mão. Entre elas um fio verde atravessa o olhal de uma chave.",
        ),
        t(
          "Eight litres. Divide them equally between the two largest vessels. Open the source and then its destination. The water runs until one empties or the other fills.",
          "Oito litros. Divida em partes iguais entre os dois maiores vasos. Abra a origem e depois o destino. A água corre até um esvaziar ou o outro encher.",
        ),
        t(
          "The lift reads one word per floor. Three times the bell forgets to ring.\n\nWhen the light goes out, touch the words it passed in silence, in order.",
          "O elevador lê uma palavra por andar. Três vezes o sino esquece de tocar.\n\nQuando a luz apagar, toque em ordem as palavras pelas quais ele passou em silêncio.",
        ),
        t(
          "The doors open in the year your mother died. You have a child’s hands again.",
          "As portas se abrem no ano em que sua mãe morreu. Você tem mãos de criança outra vez.",
        ),
      ],
      hints: [
        t("Leave one litre in the small vessel.", "Deixe um litro no vaso pequeno."),
        t(
          "Fill 5 from 8 and pour twice into 3, emptying 3 back into 8 in between.",
          "Encha o 5 pelo 8 e despeje duas vezes no 3, devolvendo o conteúdo do 3 ao 8 entre elas.",
        ),
        t("8→5, 5→3, 3→8, 5→3, 8→5, 5→3, 3→8.", "8→5, 5→3, 3→8, 5→3, 8→5, 5→3, 3→8."),
      ],
    },
    {
      title: t("Six cups", "Seis xícaras"),
      place: t("Caretaker’s flat", "Zeladoria"),
      time: "03.28",
      lines: [
        t("A spoon completes one more revolution.", "Uma colher completa mais uma volta."),
        t("Your feet do not reach the floor.", "Seus pés não alcançam o chão."),
        t("The cloth comes away in your hands.", "A toalha se solta nas suas mãos."),
      ],
      pages: [
        t(
          "Six cups on a red cloth. Three people speaking and three people listening. The caretaker irons an empty pillowcase.\n\n‘Your mother said you would come as soon as you heard the pipes.’",
          "Seis xícaras sobre um pano vermelho. Três pessoas falam e três escutam. A zeladora passa uma fronha vazia.\n\n“Sua mãe disse que você viria assim que ouvisse os canos.”",
        ),
        t(
          "A mouth at each place. Half a sentence in each mouth. Across the table the same voice finishes what it began. Let each cup ring to the end.",
          "Uma boca em cada lugar. Meia frase em cada boca. Do outro lado da mesa a mesma voz termina o que começou. Deixe cada xícara soar até o fim.",
        ),
        t(
          "Set the cups of the three workers on the saucers in the order their shifts began. Choose the cup that spoke a name, not its reply.",
          "Ponha as xícaras de quem trabalhou nos pires, na ordem em que os turnos começaram. Escolha a xícara que disse o nome, não a resposta.",
        ),
        t(
          "‘They counted the keys,’ she says. ‘One bed, three shifts. Except yours. Your mother insisted.’\n\nShe turns your cup over. Underneath, two letters scratched into the glaze. AL.",
          "“Contavam as chaves”, ela diz. “Uma cama, três turnos. Menos a sua. Sua mãe fez questão.”\n\nEla vira sua xícara. Duas letras riscadas no esmalte. AL.",
        ),
      ],
      hints: [
        t("Hear every seat, including the replies.", "Escute todos os lugares, inclusive as respostas."),
        t(
          "The two halves have the same voice and the same porcelain note.",
          "As duas metades têm a mesma voz e a mesma nota de porcelana.",
        ),
        t("Choose II, VI, IV.", "Escolha II, VI, IV."),
      ],
    },
    {
      title: t("The occupant", "O ocupante"),
      place: t("Street", "Rua"),
      time: "05.11",
      lines: [
        t("A line of ink divides the street in two.", "Uma linha de tinta divide a rua em duas."),
        t("You walk back up the margin of the form.", "Você volta pela margem do formulário."),
        t("The first knock returns.", "A primeira batida se repete."),
      ],
      pages: [
        t(
          "The foreman hands you a clipboard. As you tick the first empty square a window goes dark. You rub it out. A kitchen reappears.\n\nBehind the carbon the page is warm.",
          "O encarregado lhe entrega uma prancheta. Ao marcar o primeiro quadrado vazio, uma janela se apaga. Você apaga o risco. Uma cozinha reaparece.\n\nAtrás do carbono o papel está quente.",
        ),
        t(
          "Reconstruct the three shifts. Each worker left an object. Touch a name or object to change it. The original records still exist upstairs.",
          "Reconstrua os três turnos. Cada pessoa deixou um objeto. Toque em um nome ou objeto para trocar. Os registros originais continuam lá em cima.",
        ),
        t(
          "One bed was never shared. Restore the child’s name with the two letters under the cup and the ends of the headboard.",
          "Uma cama nunca foi dividida. Refaça o nome da criança com as duas letras da xícara e as pontas da cabeceira.",
        ),
        t(
          "Mali. Your mother is calling you in for breakfast. The foreman knocks three times against the glass.\n\nYou have one original, one carbon copy and, perhaps, one more witness.",
          "Mali. Sua mãe chama você para o café. O encarregado bate três vezes no vidro.\n\nVocê tem um original, uma cópia em carbono e, talvez, mais uma testemunha.",
        ),
      ],
      hints: [
        t(
          "The tickets at the end of the first three floors are still there.",
          "Os recibos no fim dos três primeiros andares ainda estão lá.",
        ),
        t("Needle at six, key at two, iron at ten.", "Agulha às seis, chave às quatorze, ferro às vinte e duas."),
        t("Luzia, Bento, Celina. M + AL + I.", "Luzia, Bento, Celina. M + AL + I."),
      ],
    },
  ]
}

export function liftHints(pt: boolean) {
  return pt
    ? [
        "Siga a luz. Ela se demora o mesmo tempo em cada andar.",
        "O sino toca quatro vezes. Guarde só as três pausas.",
        "Toque na segunda, na quinta e na sétima palavras.",
      ]
    : [
        "Follow the light. It spends the same time on every floor.",
        "Four bells. Keep only the three rests.",
        "Touch the second, fifth and seventh words.",
      ]
}
