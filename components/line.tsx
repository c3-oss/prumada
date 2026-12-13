import { useState } from "react"
import { tone } from "@/lib/audio"

const records = [
  [
    "15.08",
    "Every night begins with doubt",
    "The little girl on the roof has a long piece of string tied round her wrist. The other end disappears through a crack in the lid. When she gives it a tug a bell rings in the kitchen. This is how we know when to lay another place.",
  ],
  [
    "11.45",
    "The chair turns here twice",
    "Today we made a film of the kitchen. One photograph a day for six months, always from the same spot. Played at speed the table breathes in and out. The chairs circle it like dogs.",
  ],
  [
    "17.02",
    "She fixed boxes",
    "A man brought his broken radio to the exchange. My mother kept him talking while she replaced the wire. By the time he left she knew the name of every town between his house and the sea.",
  ],
  [
    "06.10",
    "False doors sound alarms",
    "We taught the children to draw our building on the backs of their hands. Make a fist and the rooms disappear. Open your hand and there is the bed you slept in. There is your brother in the next room.",
  ],
  [
    "21.18",
    "Only one breath",
    "On very cold days we wait for the pipes to fog up and write our names on them. There is room between two joints for a whole family, if you write small. The hot water comes on at nine.",
  ],
  [
    "09.30",
    "Nobody will sing here",
    "The caretaker has a beautiful contralto. During inspections she sings with her mouth closed. You feel it through the bedsprings. The children have made a game of guessing the tune.",
  ],
  [
    "13.54",
    "Zinc remembers more echoes",
    "For the last test we took a telephone down to the pavement and dialled our own number. Every window in the building opened. A woman in a blue apron leaned out and asked which of us we wanted.",
  ],
]
export function Line({ pt, ch, clip }: { pt: boolean; ch: number; clip: (t: string) => void }) {
  const [hour, phrase, original] = records[ch]
  const memory = pt
    ? [
        "A menina no terraço tem um barbante amarrado no pulso. A outra ponta some numa fresta da tampa. Quando ela puxa, um sino toca na cozinha. Assim sabemos quando pôr mais um lugar à mesa.",
        "Hoje fizemos um filme da cozinha. Uma foto por dia durante seis meses, sempre do mesmo ponto. Em velocidade alta, a mesa respira. As cadeiras dão voltas como cães.",
        "Um homem trouxe um rádio quebrado à central. Minha mãe puxou conversa enquanto trocava o fio. Quando ele saiu, ela sabia o nome de cada cidade entre a casa dele e o mar.",
        "Ensinamos as crianças a desenhar o prédio nas costas da mão. Feche a mão e os quartos somem. Abra e lá está a cama onde você dormia. Lá está seu irmão no quarto ao lado.",
        "Nos dias frios, esperamos os canos embaçarem para escrever nossos nomes. Entre duas juntas cabe uma família inteira, com letra pequena. A água quente chega às nove.",
        "A zeladora tem uma bela voz de contralto. Nas vistorias, canta de boca fechada. Dá para sentir pelas molas da cama. As crianças brincam de adivinhar a música.",
        "No último teste, levamos um telefone para a calçada e ligamos para nosso próprio número. Todas as janelas se abriram. Uma mulher de avental azul se debruçou e perguntou com quem queríamos falar.",
      ][ch]
    : original
  const words = phrase.toUpperCase().split(" ")
  const [step, turn] = useState(0)
  function wind(n: number) {
    turn(n)
    tone(164 + n * 87, 0.18, 0.3)
  }
  return (
    <section className="wire">
      <div className="row">
        {pt ? "LINHA PARTICULAR　/　" : <>PRIVATE WIRE　/　</>}
        {hour}
        <button className="small" onClick={() => clip(hour + "\n" + phrase + "\n\n" + memory)}>
          {pt ? "Recortar linha" : <>Clip wire</>}
        </button>
      </div>
      <svg viewBox="0 0 340 202" aria-hidden="true">
        <defs>
          <path id="arc" d="M45 161a125 125 0 0 1 250 0" />
        </defs>
        <g fill="none" stroke="currentColor">
          {[82, 85, 92, 108, 110, 144].map((r) => (
            <path key={r} d={`M${170 - r} 161a${r} ${r} 0 0 1 ${r * 2} 0`} />
          ))}
          {Array.from({ length: 61 }, (_, i) => (
            <path key={i} transform={`rotate(${i * 3} 170 161)`} d={`M68 161h${i % 5 ? 4 : 10}`} />
          ))}
        </g>
        <text fill="currentColor" fontSize="14" letterSpacing="2">
          <textPath href="#arc" startOffset="50%" textAnchor="middle">
            {phrase.toUpperCase()}
          </textPath>
        </text>
        <path d="M21 161H319" stroke="currentColor" />
        <g
          style={{
            transformOrigin: "170px 161px",
            rotate: (180 * step) / (words.length - 1) + "deg",
            transition: "rotate .45s",
          }}
          fill="#ff5b37"
        >
          <path d="M26 161l144 -4v8z" />
          <circle cx="170" cy="161" r="9" />
        </g>
        <text x="170" y="193" fill="currentColor" textAnchor="middle" fontSize="15">
          0{step + 1} / {words[step]}
        </text>
      </svg>
      <label>
        {pt ? "Voltar" : <>Rewind</>}
        <input
          aria-label="Private wire"
          type="range"
          value={step}
          max={words.length - 1}
          onChange={(e) => wind(+e.target.value)}
        />
        {pt ? "Tocar" : <>Play</>}
      </label>
      <p>
        {memory
          .split(" ")
          .filter((_, i, all) => i < Math.ceil((all.length * (step + 1)) / words.length))
          .join(" ")}
        {step === words.length - 1 ? "" : " …"}
      </p>
      <em>
        {pt ? (
          "A cada palavra em inglês, desça um degrau. A cada hora, recomece."
        ) : (
          <>At every new word, one step deeper. At every new hour, begin again.</>
        )}
      </em>
    </section>
  )
}
