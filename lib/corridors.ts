const english = [
  [
    "The first rung takes your weight.",
    "Cold iron comes away on your palms.",
    "The sleeve brushes your cheek.",
    "A bell rings inside the wall.",
  ],
  [
    "The light narrows to a slit.",
    "You slip between two exposures.",
    "A wet print curls underfoot.",
    "A cable descends through the drain.",
  ],
  [
    "The carpet swallows your footsteps.",
    "Your breath comes back a beat late.",
    "A word crosses from ear to ear.",
    "There is paper on the other side.",
  ],
  [
    "Two sets of stairs occupy the same air.",
    "The wall folds along a pencil line.",
    "A ruler slips into the gap.",
    "You hear water before you see it.",
  ],
  [
    "Each step displaces a little sky.",
    "The pump misses a beat.",
    "Something brass catches the light.",
    "The lift carries you sideways.",
  ],
  [
    "The floorboards give beneath the rug.",
    "A heel turns on the other side.",
    "You leave a crease in the linen.",
    "Light seeps under the street door.",
  ],
  [
    "The tape winds itself around your wrist.",
    "Someone inhales in the glass.",
    "The spools turn against each other.",
    "Your shoes reach the pavement.",
  ],
]
const ptBR = [
  [
    "O primeiro degrau aguenta seu peso.",
    "O ferro frio se desfaz nas suas mãos.",
    "A manga roça seu rosto.",
    "Uma campainha toca dentro da parede.",
  ],
  [
    "A luz se estreita até virar uma fresta.",
    "Você passa entre duas exposições.",
    "Uma foto molhada se enrola sob seu pé.",
    "Um cabo desce pelo ralo.",
  ],
  [
    "O tapete engole seus passos.",
    "Seu fôlego volta com um tempo de atraso.",
    "Uma palavra atravessa de um ouvido ao outro.",
    "Há papel do outro lado.",
  ],
  [
    "Duas escadas ocupam o mesmo ar.",
    "A parede se dobra sobre um risco de lápis.",
    "Uma régua escapa pela fresta.",
    "Você escuta a água antes de vê-la.",
  ],
  [
    "Cada passo desloca um pouco de céu.",
    "A bomba falha por um instante.",
    "Algo de latão reflete a luz.",
    "O elevador leva você de lado.",
  ],
  [
    "As tábuas cedem sob o tapete.",
    "Um salto gira do outro lado.",
    "Você deixa um vinco no linho.",
    "A luz se infiltra por baixo da porta da rua.",
  ],
  [
    "A fita dá uma volta no seu pulso.",
    "Alguém inspira dentro do copo.",
    "Os carretéis giram em sentidos opostos.",
    "Seus sapatos chegam à calçada.",
  ],
]
export function passage(ch: number, pt: boolean) {
  return (pt ? ptBR : english)[ch]
}
