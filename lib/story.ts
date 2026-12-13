export type Lock = { ask: string; answer: string; hints: string[] }
const lock = (ask: string, answer: string, ...hints: string[]): Lock => ({ ask, answer, hints })
export const story = [
  {
    title: "The lid",
    place: "Roof · 23.08",
    voice: "Is anybody up there? The roof is leaking into my kitchen again.",
    opening:
      "On the night before the demolition, someone knocked three times on the lid of the water tank.\n\nYou were standing on it.\n\nYou lifted one foot. A fourth knock came up through the other. Twenty floors below, the night bus sighed at the kerb and went on without you.",
    walk: "You follow the wet footprints to the edge of the roof.",
    witness:
      "There should be nobody left at Edifício Véspera. Your job is to make that statement true on paper. Your supervisor supplied a pencil, an empty register and a key that fits nothing.\n\nA brass plate under the tank gives the order of inspection. Someone has used the other side to keep score.",
    paper:
      "ROOF   /   KNOCK TEST\n\n        NORTH  8\n WEST  3    +    EAST  1\n        SOUTH  6\n\nFace the sunrise.\nAhead · left · behind · right.",
    first: lock(
      "The service hatch has four wheels. Set the inspection sequence.",
      "1836",
      "The numbers belong to directions.",
      "Imagine yourself facing east.",
      "Your left hand points north. Behind you is west.",
    ),
    turn: "You climb down through a trapdoor the size of a folded newspaper. Halfway down the ladder you smell soap. A wet cotton sleeve sticks to your arm.\n\nIt belongs to a shirt hanging in the shaft. A child has sewn the word HOME into its collar with green thread. You remember the uneven stitches. You made them.",
    walk2: "A clothesline runs through the concrete.",
    second:
      "Six wooden pegs hold strips of laundry tape. Their punched numbers count letters from the seam. A pencil arrow runs UP the line.\n\nAt home your mother used to write your name on everything you could lose. You think of asking her what happened to this shirt. It has been eleven years since there was a number to call.",
    slip: "LAUNDRY   /   seam at left\n\n02    AGE\n03    PIN\n02    RIM\n01    PIPE\n02    TIE\n03    MAP\n          ↑",
    last: lock(
      "The cabinet wants the six-letter term for the network of tubes.",
      "PIPING",
      "Read one letter per strip.",
      "Count from the left of each word, starting at one.",
      "Start at the bottom and work up.",
    ),
    end: "The cabinet opens onto a wall of intercom handsets. The labels have been steamed away. Behind one handset is a strip of enamel with a Roman numeral, a letter and a pressure reading.\n\nYou slip it back into its slot. There might be others.",
    seal: "II   /   I   /   8",
  },
  {
    title: "Reverse proof",
    place: "Darkroom · 23.42",
    voice: "I left the negative in the gate. Wait for the light to come through.",
    opening:
      "The darkroom used to be a nursery. On the door, a sun drawn in yellow chalk has been carefully fitted with a second set of rays in black. Inside, the sink is full of photographs.\n\nAll of them are views of the same building. Yours. Every window holds a square of midday, though it is nearly midnight.",
    walk: "A strip of white light falls between two doors.",
    witness:
      "The photographer worked for the housing authority. His job was to prove which windows had been bricked up. He drew a transparent grid over each print and numbered the occupied rooms.\n\nIn the viewfinder, the three marks only line up at one angle. Copy the symbols in their printed order. The negative was read from behind.",
    paper:
      "CONTACT SHEET   /   reversed\n\n△  7     ○  2     □  5\n+  9     ◇  4     ×  1\n\nRead the aligned frame\nfrom right to left.",
    first: lock(
      "Set the three digits on the enlarger.",
      "572",
      "Move the view until the registration lines meet.",
      "The frame shows a circle, a triangle and a square.",
      "Reverse their order, then use the symbol key.",
    ),
    turn: "The bulb warms your hand. A woman appears in the sky between two buildings, suspended there by the long exposure. You tilt the paper and see that she is standing behind you, reflected in the darkroom window.\n\nShe has your mother’s sloping shoulders. You turn too quickly. A tray comes down with a terrible clatter.",
    walk2: "The developer spreads under the skirting board.",
    second:
      "Under the fallen tray a row of scratched dates survives. Each pair is a double exposure. The photographer cancelled every letter that appeared in both words of the pair. He was interested only in what the first exposure had lost.\n\nHe filed the prints in the order the light reached the building, earliest first.",
    slip: "EXPOSURE LOG\n\n18.02   EAST  /  EAT\n07.04   GLOW  /  LOW\n11.31   SLIP  /  SIP\n16.20   SAND  /  AND\n13.06   RAIN  /  RIN",
    last: lock(
      "Name the surface on which the woman appeared.",
      "GLASS",
      "Sort the entries by time.",
      "Remove the second word’s letters from the first.",
      "GLOW loses LOW and leaves G. Continue down the time line.",
    ),
    end: "Behind the glass is a contact microphone, its cable running straight into a water pipe. From here you can hear people clearing their throats, all at once, like an audience waiting for the lights to go down.",
    seal: "IV   /   T   /   1",
  },
  {
    title: "Cross talk",
    place: "Exchange · 00.16",
    voice: "Three calls. Always the highest first. Never count a sound twice.",
    opening:
      "The exchange is the size of a wardrobe. You stand inside it with your arms pressed to your sides. Three wires come up through the floor. A neat paper flag on each one bears a different name for silence.\n\nThe first is Quiet. The second is Vacant. The last is Paid.",
    walk: "Close the door and the wires begin to sing.",
    witness:
      "Your mother worked nights here for a time. She could set a plate spinning on a fingertip and patch two callers through with her free hand. On Sundays she brought you to work with a colouring book.\n\nThe selector still turns. Sample the three channels. The bell counter on the left is broken. The fine trace is accurate.",
    paper:
      "EXCHANGE TEST\n\nCount pulses by pitch.\nHigh to low.\n\nOne channel carries its own echo.\nIgnore the faint returns.",
    first: lock(
      "Enter the three pulse counts in transmission order.",
      "425",
      "Listen to each channel, or read its trace.",
      "Pitch determines the order. A faint dot is an echo.",
      "Start at 880 Hz, then 440, then 220.",
    ),
    turn: "You put the receiver down. The conversation continues in the fillings of your teeth.\n\n‘She’ll be asleep by now,’ a woman says. ‘Carry her down the back way.’\n\nYou remember the pattern on the ceiling of a cupboard. The long ride down. Your mother explaining why the lift had no buttons on the inside.",
    walk2: "Somewhere a second receiver comes off its hook.",
    second:
      "A technician kept a log of words from the crossed lines. The exchange recorded two copies of every call, one at each end. A word heard on both sides belongs to the same conversation and can be struck out. Keep the words that have no partner, in the order spoken.\n\nThe switchboard accepts initials.",
    slip: "TIME    SEND       RETURN\n\n00      stairs     house\n01      house      hall\n02      attic       stairs\n03      tank       lift\n04      quiet      tank\n05      light      quiet\n\nRead each row left to right.",
    last: lock(
      "Which space did the exchange leave off its directory?",
      "HALL",
      "Cross matches across the entire log.",
      "Use the unmatched words in time order.",
      "The first unmatched word starts with H.",
    ),
    end: "There is a wall behind the directory. There is another wall some distance behind that. When you press your ear to the first, a pencil is drawing a very long line against the second.",
    seal: "I   /   L   /   9",
  },
  {
    title: "Tracing paper",
    place: "Drawing office · 01.03",
    voice: "We slept in shifts. Someone always had to keep a hand on the valve.",
    opening:
      "A drawing board leans across the only exit. Four plates of blue glass rest on a ledge at its foot. The first shows the tower as it was sold. The second shows the tower as it was built. The other two are completely clear until you hold them over the light.\n\nYour mother’s handwriting is everywhere.",
    walk: "You pull the drawing down over the light.",
    witness:
      "The official copy and the contractor’s copy disagree about the thickness of the walls. Move the red tracing until its corner crosses sit directly on the pale crosses.\n\nThe holes spell a word. Read across each row before dropping to the next.",
    paper:
      "VÉSPERA   /   tracing 04\n\nTwo crosses · four apertures\nRegistration tolerance 0\n\nThe true scale is on the back.",
    first: lock(
      "What does the tracing call the space between the walls?",
      "VOID",
      "Move both axes of the overlay.",
      "Match the corner crosses, then read the rings.",
      "Use the top two rings before the bottom two.",
    ),
    turn: "The wall swings away on a piano hinge. A little table, two mugs and a half-finished crossword occupy the gap. The date on the paper is tomorrow’s.\n\nYou recognise the table. Its legs were cut short so that you could eat there before you were tall enough to see out of the window.",
    walk2: "There are six metres missing from the corridor.",
    second:
      "In the office ledger the architect charged by the square metre. The six metres of missing width run the whole depth of the floor. Only the bottom three storeys were drawn correctly. Each of the remaining floors has the same hidden strip.\n\nThe amount was paid in cash. Under the signature someone has written ‘for sleeping room’.",
    slip: "SURVEY   /   metres\n\n20 floors in all\nExterior width      36\nDeclared width      30\nDepth               18\nCommon duct        2 × 3\n\nDeduct one duct per hidden strip.",
    last: lock(
      "How many square metres of habitable floor went unregistered in the whole tower?",
      "1734",
      "Find the area on one floor first.",
      "Subtract the six square metres of duct from each strip.",
      "Seventeen floors each lose 108 minus 6 square metres.",
    ),
    end: "A row of small beds fills the missing area in the drawing. Each one is labelled by shift, never by name. Beside the smallest someone has drawn a sun with two sets of rays.",
    seal: "VI   /   N   /   3",
  },
  {
    title: "Head of water",
    place: "Pump room · 01.57",
    voice: "There is air in the line. Listen to it. That is where the stairs used to be.",
    opening:
      "The floor slopes down to a square of moving black water. Above it a row of glass tubes rises into the ceiling. The tubes are the only things in here that have been dusted. Each one contains a small amount of sky.\n\nYou rest the back of your hand against the pump. It is keeping time with your pulse.",
    walk: "The pipe bends around the base of the lift.",
    witness:
      "A toy hydraulic model sits on a shelf above the flood. Someone has numbered its chambers in milk teeth. Each gate feeds more than one chamber. The floats show the sum of the incoming columns.\n\nFind the single arrangement that brings every float to its red mark. Read the four gate positions from left to right.",
    paper:
      "MODEL ONLY   /   gates A B C D\n\nI     A + B       7\nII    B + C       5\nIII   C + D       9\nIV    A + C       8\n\nEach gate runs from 0 to 9.",
    first: lock(
      "Set the model, then copy its four gate positions.",
      "5236",
      "The first two columns tell you how much larger A is than C.",
      "A exceeds C by two. Together they make eight.",
      "A is five. Use the first three targets to recover B, C and D.",
    ),
    turn: "The water drops a hand’s breadth. The heads of a hundred brass keys appear below the surface. Each is tied to the next with a short green thread.\n\nYou recognise the thread before you recognise the hand. It is your own reflection, reaching up.",
    walk2: "The keys turn slowly in the current.",
    second:
      "Every key bears a floor number and a single punched letter. A brass tag explains the night lift. It rose five floors at a time, wrapping around after twenty. The operator started at the lowest numbered key and read it before moving.\n\nOne complete circuit gave the watchword. The other keys were for the day lift.",
    slip: "NIGHT LIFT   /   cabinet B\n\n17    E       03    M\n12    D       06    R\n19    Y       02    T\n07    I       14    O",
    last: lock(
      "Give the watchword of the night lift.",
      "TIDE",
      "Use only floors the lift actually visited.",
      "Start at 02 and add five repeatedly.",
      "Read 02, 07, 12 and 17.",
    ),
    end: "Behind the pump, a lift indicator lights for the first time. There are two scales on its dial. One measures height in metres. The other measures years.",
    seal: "III   /   S   /   6",
  },
  {
    title: "Vacant possession",
    place: "Caretaker’s flat · 03.28",
    voice: "They took the numbers off the doors before they took the doors away.",
    opening:
      "When the doors open you smell coffee boiled down to tar. Six cups are set on a red cloth. A woman is ironing a stack of empty pillowcases.\n\n‘You took your time,’ she says. ‘Your mother said you’d come as soon as you heard the pipes.’\n\nYou ask her who else is here. She looks at the cups.",
    walk: "The steam lifts a corner of the inventory.",
    witness:
      "The last four tenants gave evidence under borrowed names. The caretaker remembers the order in which they handed back their keys.\n\nThe child came immediately after the tailor. The porter left before the tailor. The nurse came after the porter but before the child. Nobody handed in two keys.",
    paper:
      "EXIT REGISTER   /   key numbers\n\nTailor     6\nNurse      8\nChild      3\nPorter     1\n\nOne entry per person.",
    first: lock(
      "Reconstruct the order of the four returned keys.",
      "1863",
      "Treat the tailor and child as a single block.",
      "The nurse cannot separate the pair.",
      "Put the porter first and the nurse second.",
    ),
    turn: "The woman puts down the iron. There is a small square of paper inside every pillowcase.\n\n‘They counted the keys,’ she says. ‘They never counted the people. One bed, three shifts. You had a bed of your own. Your mother insisted.’\n\nOutside the room an unseen child begins to count backwards.",
    walk2: "Four sheets hang from the line, printed on both sides.",
    second:
      "On the front of each sheet is a name. On the back is the occupation used at the hearing. Your mother has drawn a small key in the margin. Under it she wrote, ‘Take from each of us what we gave back.’\n\nThe caretaker wants the name of the child as it appeared on the original register.",
    slip: "HEARING   /   aliases\n\nNurse     CAROLINA\nPorter    MARTA\nChild     LUIZA\nTailor    ISABEL\n\nRead in departure order.",
    last: lock(
      "The name on your first bed, four letters.",
      "MALI",
      "Use the key numbers a second time.",
      "A number selects a letter from the corresponding name.",
      "Porter gave back 1, so take the first letter of MARTA.",
    ),
    end: "‘Mali,’ she says. You have not heard that name since your mother died.\n\nThe caretaker folds the register into a paper boat and sets it in the sink. ‘We left you the building. You’ll have to decide what to do with it.’",
    seal: "V   /   E   /   2",
  },
  {
    title: "The witness",
    place: "Street level · 05.11",
    voice: "When the water comes out, hold the microphone very still.",
    opening:
      "Outside, the demolition crew are drinking coffee from plastic cups. The foreman is looking at his watch. You have a little under an hour.\n\nThe last thing between you and the street is the instrument your mother made. Six lengths of copper pipe lead into a cheap cassette recorder. The seventh leads into a drinking glass.",
    walk: "You trace the line back through the rooms you visited.",
    witness:
      "Six enamel plates, one at each stopping place. Each plate carries a position, a letter and a reading. Reassemble them on the rack from I to VI. The left-hand channel of the recorder takes letters. The right-hand channel takes pressure.\n\nIf you left any behind, the floor directory will take you back.",
    paper: "MASTER   /   channel L\n\nI   II   III   IV   V   VI\n_    _    _     _   _    _\n\nLetters only.",
    first: lock(
      "What instruction did she leave on the left channel?",
      "LISTEN",
      "Revisit the last room of each earlier chapter.",
      "The Roman numerals give positions, independent of your route.",
      "The first letter is in the exchange. The second is on the roof.",
    ),
    turn: "The glass starts to tremble. Thousands of small domestic sounds arrive at once. A pot lid falls, a baby coughs, someone turns a page. Your mother has spent the last years of her life recording every room the building officially lacked.\n\nOn your form, under VACANT, there is a single square for a tick.",
    walk2: "The tape reverses. The first knock returns.",
    second:
      "The last recording lies on the reverse side of the tape. Keep the six plates in rack order. Read their pressures backwards and subtract each from the full scale of the gauge. Include zero if the needle reaches the stop.\n\nThe foreman knocks on the front door. Three times. You have all the time you need.",
    slip: "MASTER   /   channel R\n\nFULL SCALE    9\n◀  VI   V   IV   III   II   I\n\nRecord the air above the water.",
    last: lock(
      "Set the six needles to the reverse complement.",
      "678310",
      "Use the same plates. This time keep the numbers.",
      "Read pressures from VI to I, then subtract each from nine.",
      "The first three pressures are 3, 2, 1. Their complements are 6, 7, 8.",
    ),
    end: "You put the contact microphone against the glass. Your own voice comes through, very small, practising the names of the people who were there. In the pauses you hear your mother prompting you.\n\nOn the reverse of the vacancy form you begin to write.",
    seal: "VII   /   MALI",
  },
]
