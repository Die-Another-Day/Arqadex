export type GameStatus = 'LIVE' | 'IN_DEV'

export type Game = {
  id: string
  title: string
  tagline: string
  /** Search-engine title/description for this game's play + detail pages.
   *  When absent, the play page falls back to "Play <Title> Online Free". */
  seoTitle?: string
  seoDescription?: string
  /** Player count + genre, used for the VideoGame JSON-LD schema so
   *  search engines understand the game. Only set where verified. */
  minPlayers?: number
  maxPlayers?: number
  genre?: string
  tags: string[]
  color: string
  status: GameStatus
  progress: number
  url?: string
  players: string
  mood: string
  shape: 'hex' | 'merge' | 'radar' | 'duel' | 'circle' | 'triangle' | 'bolt'
}

/**
 * Single source of truth for every experiment on the arcade.
 * Add a game here and it appears in the browser, the command
 * palette, the random picker and the cabinet automatically.
 * `url` is what the PLAY button opens; games without one are
 * shown as in-development, never as a dead link.
 */
export const GAMES: Game[] = [
  {
    id: 'bus-yatra',
    title: 'BUS YATRA',
    tagline: 'Walk to the bus stand, drive or ride any bus across 10 real Indian routes. Garage with 8 buses, weather and day & night, tickets, seat selection, coins and progression.',
    color: '#FFB020',
    shape: 'duel',
    tags: ['3D', 'SIMULATOR', 'INDIAN', 'MUSIC'],
    players: '1P + BOTS',
    mood: 'DESI ROAD TRIP',
    seoTitle: 'Play Bus Yatra Online Free — 3D Bus Simulator | Arqadex',
    seoDescription: 'Play Bus Yatra online free — drive 8 buses across 10 real Indian routes or travel as a passenger. 3D bus simulator in your browser, no download.',
    status: 'LIVE',
    progress: 100,
    url: '/play/bus-yatra',
  },
  {
    id: 'uno',
    title: 'UNO',
    tagline: 'The classic 108-card UNO game with official rules. Play solo against bots, pass-and-play with friends, or open an online room — create a room, share the code, and friends join from their own devices. 2 to 14 players.',
    color: '#E01E26',
    shape: 'circle',
    tags: ['CARDS', 'MULTIPLAYER', 'CLASSIC'],
    players: '2-14 PLAYERS',
    mood: 'Classic cards, live rooms',
    seoTitle: 'Play UNO Online Free — Arqadex',
    seoDescription: 'Play UNO online free in your browser — official rules, solo vs bots, pass and play, or online rooms with friends. No download, no sign-up.',
    minPlayers: 2,
    maxPlayers: 14,
    genre: 'Card Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/uno',
  },
  {
    id: 'terra-claim',
    title: 'TERRA CLAIM',
    tagline: 'Claim territory across a blueprint world map. Paint the Earth in your colour, cut off rival trails, and be the first to own half the planet. Solo vs 6 AI rivals.',
    color: '#2E9BFF',
    shape: 'circle',
    tags: ['TERRITORY', 'MULTIPLAYER', 'STRATEGY'],
    players: 'SOLO VS BOTS',
    mood: 'Claim the planet',
    seoTitle: 'Terra Claim — Play Territory Game Online Free | Arqadex',
    seoDescription: 'Play Terra Claim online free — claim territory on a world map, cut rival trails and own 50% of the planet. Solo vs 6 AI rivals, no download.',
    minPlayers: 1,
    maxPlayers: 7,
    genre: 'Strategy Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/terra-claim',
  },
  {
    id: 'ludo',
    title: 'LUDO',
    tagline: 'The classic board game — roll the dice, race all four tokens home, and send rivals back to base. 2 to 4 players, solo vs bots or pass-and-play with friends, plus a Snakes & Ladders tab.',
    color: '#e63946',
    shape: 'circle',
    tags: ['BOARD', 'MULTIPLAYER', 'CLASSIC'],
    players: '2-4 PLAYERS',
    mood: 'Roll the dice',
    seoTitle: 'Play Ludo Online Free with Friends — Arqadex',
    seoDescription: 'Play Ludo online free with friends — classic board game, 2 to 4 players, solo vs bots, pass and play or online rooms. No download, no sign-up.',
    minPlayers: 2,
    maxPlayers: 4,
    genre: 'Board Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/ludo',
  },
  {
    id: 'snake-and-ladders',
    title: 'SNAKE AND LADDERS',
    tagline: 'The timeless board classic — roll the dice, climb the ladders, dodge the snakes, and be the first to square 100. 2 to 4 players, solo vs bots or pass-and-play with friends.',
    color: '#2a9d8f',
    shape: 'circle',
    tags: ['BOARD', 'MULTIPLAYER', 'CLASSIC'],
    players: '2-4 PLAYERS',
    mood: 'Climb and slide',
    seoTitle: 'Play Snake and Ladders Online Free — Arqadex',
    seoDescription: 'Play Snake and Ladders online free — climb ladders, dodge snakes and race to square 100. 2 to 4 players, bots or friends, no download.',
    minPlayers: 2,
    maxPlayers: 4,
    genre: 'Board Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/snake-and-ladders',
  },
  {
    id: 'draw-guess',
    title: 'DRAW & GUESS',
    tagline: 'One player draws a secret word, everyone else races to guess it. 205 funny words, a drawing canvas, a ticking timer and points for speed — solo vs bots, pass-and-play, or online rooms with friends. 2 to 10 players.',
    color: '#ffb703',
    shape: 'circle',
    tags: ['DRAWING', 'PARTY', 'MULTIPLAYER'],
    players: '2-10 PLAYERS',
    mood: 'Draw it, guess it',
    seoTitle: 'Play Draw and Guess Online Free with Friends — Arqadex',
    seoDescription: 'Play Draw & Guess online free — one player draws a secret word, everyone else guesses. 205 funny words, timer and speed points. Solo vs bots, pass and play or online rooms, no download.',
    minPlayers: 2,
    maxPlayers: 10,
    genre: 'Party Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/draw-guess',
  },
  {
    id: 'bomb-arena',
    title: 'BOMB ARENA',
    tagline: 'Drop bombs, blast the crates, grab power-ups and be the last one standing. Timed-fuse bombs with cross blasts and chain reactions on a 15×13 arena — solo vs bots, pass-and-play, or online rooms with friends. 2 to 8 players.',
    color: '#ff5a3c',
    shape: 'bolt',
    tags: ['BOMBS', 'ARENA', 'MULTIPLAYER'],
    players: '2-8 PLAYERS',
    mood: 'Blast or be blasted',
    seoTitle: 'Play Bomb Arena Online Free with Friends — Arqadex',
    seoDescription: 'Play Bomb Arena online free — place bombs, blast crates, grab power-ups and be the last one standing. 2 to 8 players, solo vs bots, pass and play or online rooms, no download.',
    minPlayers: 2,
    maxPlayers: 8,
    genre: 'Arcade Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/bomb-arena',
  },
  {
    id: 'bluff-master',
    title: 'BLUFF MASTER',
    tagline: 'Invent a fake answer. Fool everyone. Spot the truth. 120 funny questions across 6 categories — write a bluff so good your friends vote for it, then spot the real answer before they do. 3 to 8 players.',
    color: '#8b5cf6',
    shape: 'hex',
    tags: ['BLUFF', 'PARTY', 'MULTIPLAYER'],
    players: '3-8 PLAYERS',
    mood: 'Lie well, guess better',
    seoTitle: 'Play Bluff Master Online Free with Friends — Arqadex',
    seoDescription: 'Play Bluff Master online free — invent fake answers to funny questions and fool your friends. 120 questions, 6 categories, voting and points. Solo vs bots, pass and play or online rooms, no download.',
    minPlayers: 3,
    maxPlayers: 8,
    genre: 'Party Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/bluff-master',
  },
  {
    id: 'mini-mayhem',
    title: 'MINI MAYHEM',
    tagline: 'A chaotic side-scrolling obstacle race — jump moving platforms, dodge spike pits and swinging hammers, outrun the Mayhem Wall and be the first across the line. 2 to 12 racers, solo vs bots, pass-and-play, or online rooms with friends.',
    color: '#ff9f1c',
    shape: 'bolt',
    tags: ['RACING', 'OBSTACLES', 'MULTIPLAYER'],
    players: '2-12 PLAYERS',
    mood: 'Run, jump, survive',
    seoTitle: 'Play Mini Mayhem Online Free with Friends — Arqadex',
    seoDescription: 'Play Mini Mayhem online free — a chaotic obstacle-course race with moving platforms, spike pits and the Mayhem Wall. 2 to 12 racers, solo vs bots, pass and play or online rooms, no download.',
    minPlayers: 2,
    maxPlayers: 12,
    genre: 'Racing Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/mini-mayhem',
  },
  {
    id: 'quiz-royale',
    title: 'QUIZ ROYALE',
    tagline: 'Ten questions, fifteen seconds each, 156 questions across Movies, Gaming, Science, General Knowledge, Sports and Music. Answer fast for speed points, build streaks, and outsmart the room. Solo vs bots, pass-and-play, or online rooms with friends. 2 to 12 players.',
    color: '#06d6a0',
    shape: 'circle',
    tags: ['QUIZ', 'TRIVIA', 'MULTIPLAYER'],
    players: '2-12 PLAYERS',
    mood: 'Fast brain, faster fingers',
    seoTitle: 'Play Quiz Royale Online Free with Friends — Arqadex',
    seoDescription: 'Play Quiz Royale online free — 156 trivia questions across 6 categories, 15 seconds each, speed points and streaks. 2 to 12 players, solo vs bots, pass and play or online rooms, no download.',
    minPlayers: 2,
    maxPlayers: 12,
    genre: 'Trivia Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/quiz-royale',
  },
  {
    id: 'word-clash',
    title: 'WORD CLASH',
    tagline: 'A word is on the board. Twelve seconds to type a related word — match someone else and you both clash out, miss the mark and you are eliminated. 162 prompt words across 6 categories. Last one standing wins. Solo vs bots, pass-and-play, or online rooms with friends. 2 to 8 players.',
    color: '#ef476f',
    shape: 'hex',
    tags: ['WORDS', 'PARTY', 'MULTIPLAYER'],
    players: '2-8 PLAYERS',
    mood: 'Think fast, type faster',
    seoTitle: 'Play Word Clash Online Free with Friends — Arqadex',
    seoDescription: 'Play Word Clash online free — type a related word in 12 seconds, dodge duplicate clashes and be the last one standing. 162 prompt words, 6 categories, 2 to 8 players, no download.',
    minPlayers: 2,
    maxPlayers: 8,
    genre: 'Word Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/word-clash',
  },
  {
    id: 'reflex-rush',
    title: 'REFLEX RUSH',
    tagline: 'Wait for green, then slam it. The screen turns green after a random 2 to 5 seconds — your reaction time in milliseconds decides everything, and a false start costs 800ms. Five rounds, lowest total time wins. Solo vs bots, pass-and-play, or online rooms with friends. 2 to 10 players.',
    color: '#ffd166',
    shape: 'bolt',
    tags: ['REACTION', 'SPEED', 'MULTIPLAYER'],
    players: '2-10 PLAYERS',
    mood: 'Green means go',
    seoTitle: 'Play Reflex Rush Online Free with Friends — Arqadex',
    seoDescription: 'Play Reflex Rush online free — the reaction-time duel. Wait for green, tap fast, lowest total time over 5 rounds wins. 2 to 10 players, solo vs bots, pass and play or online rooms, no download.',
    minPlayers: 2,
    maxPlayers: 10,
    genre: 'Reaction Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/reflex-rush',
  },
  {
    id: 'chess-blitz',
    title: 'CHESS BLITZ',
    tagline: 'Real chess on a fast clock — 1, 3 or 5 minutes a side, with legal moves, castling, en passant, promotion, checkmate and draws all enforced. Flag your opponent or mate them. Solo vs a bot, pass-and-play, or online rooms with friends — and spectate live games. 2 players.',
    color: '#e0e0e0',
    shape: 'hex',
    tags: ['CHESS', 'STRATEGY', 'MULTIPLAYER'],
    players: '2 PLAYERS',
    mood: 'Think in seconds',
    seoTitle: 'Play Chess Blitz Online Free — Fast Chess | Arqadex',
    seoDescription: 'Play Chess Blitz online free — real chess on 1, 3 or 5-minute clocks with full rules, flag-fall and rematches. Solo vs bot, pass and play, online rooms or spectate, no download.',
    minPlayers: 2,
    maxPlayers: 2,
    genre: 'Board Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/chess-blitz',
  },
  {
    id: 'connect-4-battle',
    title: 'CONNECT 4 BATTLE',
    tagline: 'Drop discs, build your line of four, block theirs. The classic 7×6 board with falling-disc animation, hover previews and a hard bot that thinks ahead with minimax. Solo vs bot, pass-and-play, or online rooms with friends. 2 players.',
    color: '#118ab2',
    shape: 'circle',
    tags: ['BOARD', 'STRATEGY', 'MULTIPLAYER'],
    players: '2 PLAYERS',
    mood: 'Four in a row',
    seoTitle: 'Play Connect 4 Online Free with Friends — Arqadex',
    seoDescription: 'Play Connect 4 online free — drop discs, build a line of four and block your rival on the classic 7×6 board. Solo vs bot, pass and play or online rooms, no download.',
    minPlayers: 2,
    maxPlayers: 2,
    genre: 'Board Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/connect-4-battle',
  },
  {
    id: 'sea-battle',
    title: 'SEA BATTLE',
    tagline: 'Command your fleet on a 10×10 grid — carrier, battleship, cruiser, submarine, destroyer. Place your ships, call your shots, and sink the enemy fleet before yours goes down. A hard bot hunts with parity and line targeting. Solo vs bot, pass-and-play, or online rooms with friends. 2 players.',
    color: '#073b4c',
    shape: 'hex',
    tags: ['BATTLESHIPS', 'STRATEGY', 'MULTIPLAYER'],
    players: '2 PLAYERS',
    mood: 'You sank my battleship',
    seoTitle: 'Play Sea Battle Online Free — Battleships | Arqadex',
    seoDescription: 'Play Sea Battle online free — place your fleet on a 10×10 grid and sink the enemy ships before yours go down. Solo vs bot, pass and play or online rooms, no download.',
    minPlayers: 2,
    maxPlayers: 2,
    genre: 'Strategy Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/sea-battle',
  },
  {
    id: 'ultimate-tic-tac-toe',
    title: 'ULTIMATE TIC TAC TOE',
    tagline: 'Tic tac toe, nine times over. A 3×3 grid of mini-boards — your move sends your rival to the matching board, and winning a board claims it. Win three boards in a row to take the game. Solo vs bot, pass-and-play, or online rooms with friends. 2 players.',
    color: '#7b2cbf',
    shape: 'hex',
    tags: ['BOARD', 'STRATEGY', 'MULTIPLAYER'],
    players: '2 PLAYERS',
    mood: 'Nine boards, one winner',
    seoTitle: 'Play Ultimate Tic Tac Toe Online Free — Arqadex',
    seoDescription: 'Play Ultimate Tic Tac Toe online free — a 3×3 grid of mini-boards where every move sends your rival somewhere new. Solo vs bot, pass and play or online rooms, no download.',
    minPlayers: 2,
    maxPlayers: 2,
    genre: 'Board Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/ultimate-tic-tac-toe',
  },
  {
    id: 'neon-drift-battle',
    title: 'NEON DRIFT BATTLE',
    tagline: 'Drift, boost and ram in a glowing neon arena. Momentum steering, handbrake slides, boost pads and oil slicks — high-speed rams knock rivals out, and the last car with lives left takes the round. 3 lives, 3 or 5 rounds. Solo vs bots, pass-and-play, or online rooms with friends. 2 to 8 players.',
    color: '#00f5ff',
    shape: 'bolt',
    tags: ['DRIFT', 'RACING', 'MULTIPLAYER'],
    players: '2-8 PLAYERS',
    mood: 'Drift or be drifted',
    seoTitle: 'Play Neon Drift Battle Online Free with Friends — Arqadex',
    seoDescription: 'Play Neon Drift Battle online free — drift, boost and ram rivals out of a neon arena. 2 to 8 cars, 3 lives, 3 or 5 rounds, solo vs bots, pass and play or online rooms, no download.',
    minPlayers: 2,
    maxPlayers: 8,
    genre: 'Racing Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/neon-drift-battle',
  },
  {
    id: 'snake-royale',
    title: 'SNAKE ROYALE',
    tagline: 'Twelve snakes, one neon arena. Steer with momentum, eat to grow, grab special food for crash shields, boost and bonus gems — and do not crash into anyone. Timed rounds, elimination feed, and a leaderboard that crowns the longest survivor. Solo vs bots, pass-and-play, or online rooms with friends. 2 to 12 players.',
    color: '#80ed99',
    shape: 'circle',
    tags: ['SNAKE', 'ARENA', 'MULTIPLAYER'],
    players: '2-12 PLAYERS',
    mood: 'Eat, grow, survive',
    seoTitle: 'Play Snake Royale Online Free with Friends — Arqadex',
    seoDescription: 'Play Snake Royale online free — 2 to 12 snakes in one neon arena, special food, timed rounds and an elimination feed. Solo vs bots, pass and play or online rooms, no download.',
    minPlayers: 2,
    maxPlayers: 12,
    genre: 'Arcade Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/snake-royale',
  },
  {
    id: 'tank-wars',
    title: 'TANK WARS',
    tagline: 'Roll into a destructible arena — brick walls take 3 hits, steel never breaks. Grab Rapid Fire, Big Shells, Shield, Speed and Repair, then blast rivals in free-for-all or Red-vs-Blue team battles. First to 2 round wins takes the match. Solo vs bots, pass-and-play, or online rooms with friends. 2 to 8 players.',
    color: '#f48c06',
    shape: 'bolt',
    tags: ['TANKS', 'BATTLE', 'MULTIPLAYER'],
    players: '2-8 PLAYERS',
    mood: 'Roll in, blast out',
    seoTitle: 'Play Tank Wars Online Free with Friends — Arqadex',
    seoDescription: 'Play Tank Wars online free — destructible arenas, 5 upgrades, free-for-all or team battles. First to 2 rounds wins. 2 to 8 players, solo vs bots, pass and play or online rooms, no download.',
    minPlayers: 2,
    maxPlayers: 8,
    genre: 'Action Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/tank-wars',
  },
  {
    id: 'bottle-blast',
    title: 'BOTTLE BLAST',
    tagline: 'Aim, throw, smash — hurl stones at stacked bottles and blast every last one. Solo adventure levels, endless mode, pass-and-play, or online rooms with friends. Music plays while you throw, and every bottle blast gets its own sound. 2 to 8 players.',
    color: '#84cc16',
    shape: 'hex',
    tags: ['BOTTLES', 'THROW', 'MULTIPLAYER'],
    players: '2-8 PLAYERS',
    mood: 'Aim, throw, smash',
    seoTitle: 'Play Bottle Blast Online Free — Stone Throw Bottle Shooting Game | Arqadex',
    seoDescription: 'Play Bottle Blast online free — throw stones and blast bottles in solo adventure levels, endless mode, pass and play or online rooms. Music and blast sounds, no download.',
    minPlayers: 2,
    maxPlayers: 8,
    genre: 'Action Game',
    status: 'LIVE',
    progress: 100,
    url: '/play/bottle-blast',
  },
  {
    id: 'jhatka',
    title: 'JHATKA',
    tagline:
      'Chatpata reaction duel. Green dekhte hi apni side dabao — jaldi dabaya to jhatka, der ki to haar. Best of 3 rounds, same phone, first to 2 wins. No downloads, no accounts, no ads — or practice solo vs the bot.',
    tags: ['COUPLES', 'REACTION', 'CHATPATA'],
    color: '#FF2DA6',
    status: 'LIVE',
    progress: 100,
    url: '/play/jhatka',
    players: '2 PLAYERS',
    mood: 'Bijli se tez',
    seoTitle: 'Play Jhatka Online Free — Reaction Duel Game | Arqadex',
    seoDescription: 'Play Jhatka online free — a fast reaction duel for couples. Tap the instant the screen turns green. Best of 3 rounds, no download.',
    shape: 'bolt',
  },
  {
    id: 'tap-dhamaka',
    title: 'TAP DHAMAKA',
    tagline:
      'Chatpata tap race. 10 second, bas ungliyaan — sabse zyada tap karo, round tumhara. Best of 3 rounds on one phone, first to 2 wins. No downloads, no accounts, no ads — or practice solo vs the bot.',
    tags: ['COUPLES', 'SPEED', 'CHATPATA'],
    color: '#FF7A00',
    status: 'LIVE',
    progress: 100,
    url: '/play/tap-dhamaka',
    players: '2 PLAYERS',
    mood: 'Ungliyaan aag',
    seoTitle: 'Play Tap Dhamaka Online Free — Tap Race Game | Arqadex',
    seoDescription: 'Play Tap Dhamaka online free — a 10-second tap race for couples. Most taps wins the round. Best of 3, no download, no sign-up.',
    shape: 'circle',
  },
  {
    id: 'hawa-hockey',
    title: 'HAWA HOCKEY',
    tagline:
      'Chatpata air hockey. Puck hawa mein, paddle haath mein — drag your paddle, pehle 3 goal karo. 60-second cap, one phone, two players. No downloads, no accounts, no ads — or practice solo vs the bot.',
    tags: ['COUPLES', 'SPORTS', 'CHATPATA'],
    color: '#00F5FF',
    status: 'LIVE',
    progress: 100,
    url: '/play/hawa-hockey',
    players: '2 PLAYERS',
    mood: 'Goal ya go home',
    seoTitle: 'Play Hawa Hockey Online Free — Air Hockey Game | Arqadex',
    seoDescription: 'Play Hawa Hockey online free — air hockey for couples on one phone. First to 3 goals wins. No download, no sign-up.',
    shape: 'duel',
  },
  {
    id: 'yaaddasht',
    title: 'YAADDASHT',
    tagline:
      'Chatpata memory duel. Dimaag ki kasrat — do cards palto, jodi milao, jeet jao. 8 jodiyaan on one phone, most pairs wins. No downloads, no accounts, no ads — or practice solo vs the bot.',
    tags: ['COUPLES', 'MEMORY', 'CHATPATA'],
    color: '#7A5CFF',
    status: 'LIVE',
    progress: 100,
    url: '/play/yaaddasht',
    players: '2 PLAYERS',
    mood: 'Bhool gaye to gaye',
    seoTitle: 'Play Yaaddasht Online Free — Memory Game | Arqadex',
    seoDescription: 'Play Yaaddasht online free — a memory card duel for couples. Match 8 pairs before your partner does. No download, no sign-up.',
    shape: 'hex',
  },
  {
    id: 'pehchan-kaun',
    title: 'PEHCHAN KAUN',
    tagline:
      'Chatpata know-me quiz. Tu mujhe kitna jaanta hai? Apne baare mein jawaab do, partner guess kare — 6 rounds, zyada sahi guesses jeete. Pyaar ka asli test, one phone. No downloads, no accounts, no ads.',
    tags: ['COUPLES', 'QUIZ', 'CHATPATA'],
    color: '#FF004C',
    status: 'LIVE',
    progress: 100,
    url: '/play/pehchan-kaun',
    players: '2 PLAYERS',
    mood: 'Pyaar ka test',
    seoTitle: 'Play Pehchan Kaun Online Free — Couples Quiz | Arqadex',
    seoDescription: 'Play Pehchan Kaun online free — the couples quiz that tests how well your partner knows you. 6 rounds, no download.',
    shape: 'merge',
  },
  {
    id: 'protocol-zero',
    title: 'PROTOCOL ZERO',
    tagline:
      'High-pressure human response experiment testing reflex, tolerance, decision patterns, and psychological endurance through escalating neural simulations.',
    tags: ['REFLEX', 'PSYCHO', 'SIM', 'NEURAL'],
    color: '#FF004C',
    status: 'LIVE',
    progress: 100,
    url: '/play/protocol-zero',
    players: 'SOLO',
    mood: 'High pressure',
    seoTitle: 'Play Protocol Zero Online Free — Reflex Game | Arqadex',
    seoDescription: 'Play Protocol Zero online free — a high-pressure reflex experiment with escalating neural simulations. No download, no sign-up.',
    shape: 'radar',
  },
  {
    id: 'baldys-escape',
    title: "BALDYS ESCAPE",
    tagline:
      'Navigate corrupted digital landscapes. Reality is fragmented. Speed is you.',
    tags: ['RUNNER', 'GLITCH', 'JUMP'],
    color: '#C7FF4D',
    status: 'LIVE',
    progress: 100,
    url: '/play/baldys-escape',
    players: 'SOLO',
    mood: 'Fast & glitchy',
    seoTitle: 'Play Baldys Escape Online Free — Runner Game | Arqadex',
    seoDescription: 'Play Baldys Escape online free — a fast glitch runner through corrupted digital worlds. Jump, dodge, survive. No download.',
    shape: 'hex',
  },
  {
    id: 'merge-ball',
    title: 'MERGE BALL',
    tagline:
      'Physics-driven chaotic merge experience with neon arcade aesthetics. Drop, collide, and evolve unstable quantum spheres.',
    tags: ['PHYSICS', 'CASUAL', 'NEON'],
    color: '#00F5FF',
    status: 'LIVE',
    progress: 100,
    url: '/play/merge-ball',
    players: 'SOLO',
    mood: 'Chaotic & chill',
    seoTitle: 'Play Merge Ball Online Free — Physics Puzzle | Arqadex',
    seoDescription: 'Play Merge Ball online free — a physics merge puzzle with neon arcade style. Drop, collide and evolve spheres. No download.',
    shape: 'merge',
  },
  {
    id: 'signal-collapse',
    title: 'SIGNAL COLLAPSE',
    tagline:
      'Trace corrupted signals through collapsing neon infrastructure before the entire network fails.',
    tags: ['PUZZLE', 'NETWORK', 'DARK'],
    color: '#FF3410',
    status: 'LIVE',
    progress: 100,
    url: '/signal-collapse/',
    players: 'SOLO',
    mood: 'Race the collapse',
    seoTitle: 'Play Signal Collapse Online Free — Puzzle Game | Arqadex',
    seoDescription: 'Play Signal Collapse online free — trace corrupted signals through a collapsing neon network before time runs out. No download.',
    shape: 'radar',
  },
  {
    id: 'vi-battle',
    title: 'VI-BATTLE',
    tagline:
      'Voice-controlled neural combat simulator where phonetic commands directly control real-time cybernetic warfare.',
    tags: ['VOICE', 'COMBAT', 'AI'],
    color: '#FF3D81',
    status: 'LIVE',
    progress: 100,
    url: '/vi-battle/',
    players: 'SOLO',
    mood: 'Shout to fight',
    seoTitle: 'Play Vi-Battle Online Free — Voice Combat Game | Arqadex',
    seoDescription: 'Play Vi-Battle online free — voice-controlled combat where your shouts drive the battle. No download, no sign-up.',
    shape: 'duel',
  },
  {
    id: 'quantum-drift',
    title: 'QUANTUM DRIFT',
    tagline:
      'Pilot through superposition states. Exist in multiple paths simultaneously until observed.',
    tags: ['PHYSICS', 'QUANTUM', 'RACING'],
    color: '#7A5CFF',
    status: 'LIVE',
    progress: 100,
    url: '/play/quantum-drift',
    players: 'SOLO',
    mood: 'Bend the track',
    seoTitle: 'Play Quantum Drift Online Free — Racing Game | Arqadex',
    seoDescription: 'Play Quantum Drift online free — race through superposition tracks in a physics racer. Bend the track, no download.',
    shape: 'circle',
  },
  {
    id: 'multiplayer-psych',
    title: 'MULTIPLAYER PSYCH',
    tagline:
      'Social dynamics as game loops. Collective behaviour shaping emergent narratives.',
    tags: ['SOCIAL', 'MULTIPLAYER', 'EXPERIMENTAL'],
    color: '#FF2DA6',
    status: 'LIVE',
    progress: 100,
    url: '/multiplayer-psych/',
    players: 'MULTIPLAYER',
    mood: 'People are the mechanic',
    seoTitle: 'Multiplayer Psych — Social Experiment Game | Arqadex',
    seoDescription: 'Multiplayer Psych online — a social experiment game where group behaviour shapes the story. Play with friends, no download.',
    shape: 'duel',
  },
  {
    id: 'neon-duel',
    title: 'NEON DUEL',
    tagline:
      'Arqadex\'s first real multiplayer game. Create a room, share the link, and duel your friends, your group — or your partner — in a fastest-finger reaction battle. No downloads, no accounts, peer-to-peer.',
    tags: ['REACTION', 'MULTIPLAYER', 'PARTY'],
    color: '#FF2DA6',
    status: 'LIVE',
    progress: 100,
    url: '/play/neon-duel',
    players: 'MULTIPLAYER',
    mood: 'Fastest finger wins',
    seoTitle: 'Play Neon Duel Online Free — Reaction Duel Game | Arqadex',
    seoDescription: 'Play Neon Duel online free — fastest-finger reaction duels with friends in live rooms. Create a room, share the link, no download.',
    shape: 'duel',
  },
  {
    id: 'neon-outlaw',
    title: 'NEON OUTLAW',
    tagline:
      'Arqadex\'s first open-city game. You are KAI, a street racer new to Neon City — do the Fixer\'s jobs, win street races against rival crews, and survive the heat. Walk neon streets, jack sports cars and vans, explore the beach, docks and park, and play the full story chain — a GTA-style sandbox in your browser, no downloads.',
    tags: ['OPEN WORLD', 'DRIVING', 'CINEMATIC'],
    color: '#FF2DA6',
    status: 'LIVE',
    progress: 100,
    url: '/play/neon-outlaw',
    players: 'SOLO',
    mood: 'Outrun the heat',
    seoTitle: 'Play Neon Outlaw Online Free — Open City Racer | Arqadex',
    seoDescription: 'Play Neon Outlaw online free — an open-city street racing game. Do jobs, win races and survive the heat. No download.',
    shape: 'duel',
  },
  {
    // Renamed 2026-12-06: the new multiplayer REFLEX RUSH lives at
    // /play/reflex-rush, so the built-in solo reaction test keeps its
    // /reflex/ page under this id to avoid a duplicate game id.
    id: 'reflex-test',
    title: 'REFLEX TEST',
    tagline:
      'The arcade\'s own built-in reaction test. Wait for the flash, strike as fast as you can, and beat your best time. No install, no account.',
    tags: ['REFLEX', 'BUILT-IN', 'SPEED'],
    color: '#00FF88',
    status: 'LIVE',
    progress: 100,
    url: '/reflex/',
    players: 'SOLO',
    mood: 'Pure reaction',
    seoTitle: 'Play Reflex Test Online Free — Reaction Test | Arqadex',
    seoDescription: 'Play Reflex Test online free — the arcade reaction test. Wait for the flash, strike fast, beat your best. No download.',
    shape: 'bolt',
  },
  {
    id: 'aim-trainer',
    title: 'AIM TRAINER',
    tagline:
      'Thirty seconds, endless targets. Click fast, miss nothing, and chase a score the cabinet remembers.',
    tags: ['AIM', 'SPEED', 'BUILT-IN'],
    color: '#FF7A00',
    status: 'LIVE',
    progress: 100,
    url: '/aim/',
    players: 'SOLO',
    mood: 'Pure aim',
    seoTitle: 'Play Aim Trainer Online Free — Aim Game | Arqadex',
    seoDescription: 'Play Aim Trainer online free — 30 seconds of pure aim. Click fast, miss nothing, chase the high score. No download.',
    shape: 'circle',
  },
  {
    id: 'ctrl',
    title: 'CTRL',
    tagline:
      'Control systems pushed to the breaking point. Every action triggers an unpredictable cascade.',
    tags: ['CONTROL', 'CHAOS', 'REACTION'],
    color: '#FF2DA6',
    status: 'IN_DEV',
    progress: 72,
    players: 'SOLO',
    mood: 'Still in the lab',
    shape: 'triangle',
  },
]

export const LIVE_GAMES = GAMES.filter((g) => g.status === 'LIVE')
export const ALL_TAGS = Array.from(new Set(GAMES.flatMap((g) => g.tags))).sort()

/**
 * Play Store-style listing data for each game's detail page
 * (/games/[slug]). `description` is the long store description,
 * `howTo` is the tutorial shown when the player taps PLAY TUTORIAL.
 * Ratings and download counts are NOT invented — a game with no
 * ratings yet honestly says so on its page.
 */
export type GameFaq = { q: string; a: string }

/** Full SEO guide shown below the game frame on the play page.
 *  Only filled in where the facts are verified against the shipped
 *  game — never invent rules, ladders or snake positions. */
export type GameDetail = {
  description: string
  howTo: string[]
  screenshots: string[]
  videos: string[]
  rules?: string[]
  modes?: string[]
  tips?: string[]
  faqs?: GameFaq[]
}

/** VideoGame structured data for a game page. Player counts and genre
 *  come from the verified fields on the game; everything else is the
 *  honest, shared truth (free, browser-only, no download). */
export function videoGameJsonLd(game: Game) {
  const players =
    game.minPlayers && game.maxPlayers
      ? {
          '@type': 'QuantitativeValue',
          minValue: game.minPlayers,
          maxValue: game.maxPlayers,
        }
      : undefined
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: game.title,
    description: game.seoDescription ?? game.tagline,
    url: `https://arqadex.site${game.url ?? `/play/${game.id}`}`,
    applicationCategory: 'GameApplication',
    operatingSystem: 'Web browser',
    genre: game.genre ?? game.tags[0],
    ...(players ? { numberOfPlayers: players } : {}),
    playMode: game.maxPlayers && game.maxPlayers > 1 ? ['SinglePlayer', 'MultiPlayer'] : 'SinglePlayer',
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
    author: { '@type': 'Organization', name: 'ARQADEX', url: 'https://arqadex.site/' },
  }
}

const DETAIL_DEFAULTS: GameDetail = {
  description: '',
  howTo: ['Open the game.', 'Follow the on-screen instructions.', 'Have fun.'],
  screenshots: [],
  videos: [],
}

export const GAME_DETAILS: Record<string, Partial<GameDetail>> = {
  'bus-yatra': {
    description:
      'BUS YATRA is a 3D Indian bus simulator. Walk through a living city to the bus stand, then choose: DRIVE any of 8 buses across 10 real routes — Vadodara to Ahmedabad and beyond — or TRAVEL as a passenger, buy a ticket, pick your seat and watch the city roll by. Realistic buses with working dashboards, a conductor who checks tickets, passengers who board and alight, weather and day-night driving, a garage to unlock new buses with coins, and original Bollywood-style radio that changes with the place. No downloads, no accounts — just drive.',
    howTo: [
      'Walk to the bus stand using the joystick or WASD keys.',
      'Stand next to a bus and choose DRIVE or TRAVEL.',
      'Driving: steer with the joystick or arrow keys, brake near stops, open the doors to let passengers board.',
      'Travelling: buy a ticket, pick a seat on the seat map, and enjoy the ride.',
      'Earn coins from fares and unlock new buses in the garage.',
    ],
    screenshots: ['/games/bus-yatra/shot-1.png', '/games/bus-yatra/shot-2.png'],
  },
  uno: {
    description:
      'UNO is the classic card game, now on Arqadex with the official 108-card deck and official rules. Play solo against bots, pass-and-play with friends on one phone, or open an online room: create a room, share the 6-letter code, and friends join from their own devices. 2 to 14 players, with Skip, Reverse, Draw Two, Wild and Wild Draw Four, UNO calls and scoring to 500. No downloads, no accounts — just play.',
    howTo: [
      'Pick Solo vs Bots, Pass & Play, or Online Room.',
      'Online Room: tap Create room, share the 6-letter code with friends, and they join from their own device.',
      'On your turn, play a card that matches the top card by colour, number or symbol — or play a Wild.',
      'Down to one card? Call UNO, or pick up 2 cards if someone catches you.',
      'First to empty your hand wins the round. Points are scored from the cards left in everyone else\'s hands.',
    ],
    screenshots: ['/games/uno/shot-1.png', '/games/uno/shot-2.png'],
    rules: [
      'The deck has 108 cards: four colours (red, yellow, green, blue), each with numbers 0–9 plus Skip, Reverse and Draw Two, plus 4 Wild and 4 Wild Draw Four cards.',
      'Every player starts with 7 cards. On your turn, play a card that matches the top of the discard pile by colour, number or symbol — or play a Wild card at any time.',
      'Skip skips the next player. Reverse changes the direction of play — with only 2 players it acts as a Skip.',
      'Draw Two makes the next player draw 2 cards and lose their turn. Draw Two cards cannot be stacked.',
      'Wild lets you choose the next colour. Wild Draw Four lets you choose the colour and makes the next player draw 4 — but if you had a card matching the current colour, the next player can challenge you: if the challenge succeeds you draw 4 instead, if it fails they draw 6.',
      'If you cannot play, draw 1 card — and play it immediately if it matches.',
      'Down to your last card? Call UNO. If another player catches you before you do, you draw 2 cards.',
      'The first player to empty their hand wins the round. Everyone else\'s leftover cards are scored — number cards at face value, action cards 20 points, Wild cards 50 — and the first player to 500 points wins the match.',
    ],
    modes: [
      'Solo vs Bots — practice against computer opponents in 3 difficulty levels, 2 to 14 players.',
      'Pass & Play — friends share one phone or computer, taking turns with hidden hands.',
      'Online Room — create a room, share the 6-letter code or invite link, and friends join from their own devices. Empty seats are filled with bots, and a bot takes over if a player drops out.',
    ],
    tips: [
      'Save your Wild cards for the endgame, when no colour is safe to play.',
      'Watch what colours your opponents keep drawing — that tells you what they do not have.',
      'Call UNO the moment you play your second-last card. The button is right there, and forgetting it costs 2 cards.',
      'A Wild Draw Four is a bluff: only play it when you genuinely have no card of the current colour, or a challenge will cost you 4 cards.',
    ],
    faqs: [
      { q: 'How many players can play UNO online on Arqadex?', a: '2 to 14 players. You can mix real friends with bots — bots fill any empty seats, so a room works with just 2 humans too.' },
      { q: 'Can I play UNO online with friends on different phones?', a: 'Yes. Pick Online Room, tap Create room, and share the invite link or 6-letter code. Your friend opens the link, enters a name, and joins straight into your room — no download or sign-up needed. The host phone runs the table, so it needs to stay online with the game open.' },
      { q: 'What happens if I forget to call UNO?', a: 'If another player catches you with one card left before you call UNO, you draw 2 cards as a penalty. Call UNO as soon as you play your second-last card.' },
      { q: 'Can you stack Draw Two cards in UNO?', a: 'No. Arqadex UNO follows the official rules, so Draw Two cards cannot be stacked — the next player draws 2 and loses their turn.' },
      { q: 'How does the Wild Draw Four challenge work?', a: 'If you suspect the player who played Wild Draw Four actually had a card matching the colour in play, challenge them. If you are right, they draw 4 cards instead of you. If you are wrong, you draw 6 cards.' },
      { q: 'Is UNO on Arqadex free?', a: 'Yes — completely free, no download, no account and no sign-up. Open the page in any browser on your phone or computer and play.' },
    ],
  },
  'terra-claim': {
    description:
      'TERRA CLAIM is a territory game on a blueprint world map. You start with a small patch of Earth in your colour and paint your way across the planet — loop back to your land to claim everything inside, but if a rival cuts your trail while you are out, you are done. Play solo against 6 AI rivals and be the first to own 50% of the map. No downloads, no accounts — just claim.',
    howTo: [
      'Move with your mouse, arrow keys, or WASD — on mobile, drag to steer.',
      'Leave your land to draw a trail, then loop back home to claim everything inside it.',
      'Never let a rival touch your trail while you are outside your land.',
      'Cut rival trails to knock them out and take their land.',
      'First to 50% of the map wins.',
    ],
    screenshots: ['/games/terra-claim/shot-1.png', '/games/terra-claim/shot-2.png'],
    rules: [
      'You start with a small patch of land in your colour. Leave it to draw a trail behind you — loop back to your own land to claim everything inside the loop.',
      'Crossing a rival\'s exposed trail wipes them out, and the same happens to you: if anyone touches your trail while you are outside your land, you are out.',
      'Each level is a single country with its real borders. Claim 50% of that country to conquer it, then move on to the next country.',
      'The campaign runs through 14 countries across 6 continents: Asia (India, China, Japan), Europe (France, Spain, Italy), Africa (Egypt, South Africa, Madagascar), North America (USA, Mexico), South America (Brazil, Argentina) and Oceania (Australia).',
      'You can start from any country on the map — tap a country on the start screen to begin there. Conquered countries are marked with a tick.',
      '6 AI rivals — Atlas, Nova, Orbit, Vega, Kairo and Zephyr — claim land and cut trails at the same time as you.',
      'Movement is free 360° steering: glide and curve at any angle with WASD or arrow keys, or drag and swipe on mobile.',
    ],
    modes: [
      'Country campaign — conquer one country at a time, 50% to win it, then the next country in the continent, then the next continent.',
      'Solo vs 6 AI rivals — every country is you against Atlas, Nova, Orbit, Vega, Kairo and Zephyr.',
    ],
    tips: [
      'Claim in small loops near your border instead of one giant loop — a long exposed trail is an easy target.',
      'Watch the leaderboard: a rival close to 50% is the one to cut, not the one at the bottom.',
      'Cut a rival\'s trail when they are far from home — that is the fastest way to take them out and grab their land.',
      'Do not hug the country border for long stretches; a rival can trap you against it with nowhere to loop back.',
    ],
    faqs: [
      { q: 'How do you win Terra Claim?', a: 'Claim 50% of the country you are playing. Loop back to your own land to claim the area inside your trail, and cut rival trails to stop them reaching 50% first.' },
      { q: 'What happens if a rival cuts my trail?', a: 'You are out for that country — your trail is wiped and you lose the land you had not yet claimed. You can retry the same country.' },
      { q: 'Can I start from any country?', a: 'Yes. The start screen shows a world map — tap any country to start there. Conquered countries are ticked, and you can switch countries from the pause menu too.' },
      { q: 'How many countries are in Terra Claim?', a: '14 countries across 6 continents: India, China and Japan in Asia; France, Spain and Italy in Europe; Egypt, South Africa and Madagascar in Africa; USA and Mexico in North America; Brazil and Argentina in South America; and Australia in Oceania.' },
      { q: 'Is Terra Claim free to play?', a: 'Yes — free in your browser, no download, no account and no sign-up. It works on phone and computer.' },
    ],
  },
  ludo: {
    description:
      'LUDO is the classic board game, now on Arqadex. Roll the dice, bring your tokens out of base, race them around the board and home — and send rivals back to base when you land on them. 2 to 4 players, solo vs bots or pass-and-play with friends on one device, with a Snakes & Ladders tab in the same game. No downloads, no accounts — just roll.',
    howTo: [
      'Tap the dice to roll. You need a 6 to bring a token out of base.',
      'Tap one of your tokens to move it by the rolled number.',
      'Land on a rival token to send it back to base.',
      'Get all four tokens home first to win.',
      'Switch to the Snakes & Ladders tab for a second classic board.',
    ],
    screenshots: ['/games/ludo/shot-1.png', '/games/ludo/shot-2.png'],
    rules: [
      'Each player has 4 tokens in their base. Roll a 6 to bring a token out onto the board.',
      'On your turn, roll the dice and tap one of your tokens to move it forward by the rolled number.',
      'Land on a rival\'s token to capture it — it goes all the way back to its base.',
      'Star squares are safe: tokens sitting on a star cannot be captured.',
      'You get an extra turn when you roll a 6, capture a rival, or bring a token home. Roll three 6s in a row and you lose your turn.',
      'You need an exact roll to move a token into the centre home. Overshooting does not count.',
      'The first player to bring all 4 tokens home wins the game.',
    ],
    modes: [
      'Solo vs Bots — play against computer opponents, 2 to 4 players.',
      'Pass & Play — friends share one phone or computer and take turns rolling.',
      'Online Room — create a room, share the code or invite link, and friends join from their own devices. Empty seats are filled with bots.',
    ],
    tips: [
      'Do not rush every token out at once — a token sitting in base is safe, and a 6 is worth more when you have a token ready to move.',
      'Spread your tokens around the board so one capture cannot set you back too far.',
      'Park a token on a star square when a rival is close behind you — it cannot be captured there.',
      'Use your extra turn from a 6 to bring out a second token instead of pushing the same one further into danger.',
    ],
    faqs: [
      { q: 'How do I get a token out of base in Ludo?', a: 'Roll a 6. Only a 6 brings a token out of base and onto the starting square.' },
      { q: 'What are the star squares in Ludo?', a: 'Star squares are safe squares. A token on a star cannot be captured, no matter who lands on it.' },
      { q: 'What happens if I roll three 6s in a row?', a: 'You lose your turn. The extra turns from rolling 6s stop at three in a row.' },
      { q: 'Can I play Ludo online with friends?', a: 'Yes. Pick Online Room, create a room, and share the invite link or 6-letter code. Friends join from their own phones, and bots fill any empty seats.' },
      { q: 'Do I need an exact roll to finish in Ludo?', a: 'Yes. A token needs the exact number to move into the centre home — if you roll more than needed, that token cannot move.' },
      { q: 'Is Ludo on Arqadex free?', a: 'Yes — free in your browser, no download, no account and no sign-up. It works on phone and computer.' },
    ],
  },
  'snake-and-ladders': {
    description:
      'SNAKE AND LADDERS is the timeless board classic, now on Arqadex. Roll the dice and race to square 100 — climb the ladders to shoot ahead, but watch out for the snakes waiting to slide you back down. 2 to 4 players, solo vs bots or pass-and-play with friends on one device. No downloads, no accounts — just roll.',
    howTo: [
      'Tap the dice to roll and move your token forward.',
      'Land on the foot of a ladder to climb straight to the top.',
      'Land on a snake head and you slide all the way down its tail.',
      'First player to reach square 100 exactly wins.',
    ],
    screenshots: ['/games/snake-and-ladders/shot-1.png', '/games/snake-and-ladders/shot-2.png'],
    rules: [
      'The board has 100 squares, numbered from 1 at the bottom to 100 at the top, winding back and forth row by row.',
      'On your turn, roll the dice and move your token forward that many squares.',
      'Land on the foot of a ladder and you climb straight to its top. This board has 9 ladders: 2 to 38, 4 to 14, 9 to 31, 21 to 42, 28 to 84, 36 to 44, 51 to 67, 71 to 91 and 80 to 100.',
      'Land on a snake\'s head and you slide all the way down its tail. This board has 10 snakes: 16 to 6, 47 to 26, 49 to 11, 56 to 53, 62 to 19, 64 to 60, 87 to 24, 93 to 73, 95 to 75 and 98 to 78.',
      'Rolling a 6 gives you another turn.',
      'You must land on square 100 exactly to win. If you roll more than you need, the extra steps bounce back from 100.',
    ],
    modes: [
      'Solo vs Bots — race computer opponents to square 100, 2 to 4 players.',
      'Pass & Play — friends share one phone or computer and take turns rolling.',
      'Online Room — create a room, share the code or invite link, and friends join from their own devices. Empty seats are filled with bots.',
    ],
    tips: [
      'The ladder from 28 to 84 is the biggest jump on the board — landing on 28 can win you the game.',
      'Watch out after square 80: the snake at 98 drops you to 78, right when the finish is in sight.',
      'A 6 is worth more than a big move — it gives you another roll, so two small climbs can beat one lucky one.',
      'There is no way to dodge a snake except by not landing on its head, so plan your hopes around the ladders, not the snakes.',
    ],
    faqs: [
      { q: 'How do you win Snake and Ladders?', a: 'Be the first to land on square 100 exactly. If you roll more than the squares left, the extra steps bounce back from 100.' },
      { q: 'What happens when you land on a snake?', a: 'You slide down the snake to its tail. On this board the snakes are 16 to 6, 47 to 26, 49 to 11, 56 to 53, 62 to 19, 64 to 60, 87 to 24, 93 to 73, 95 to 75 and 98 to 78.' },
      { q: 'Where are the ladders in Snake and Ladders?', a: 'There are 9 ladders: 2 to 38, 4 to 14, 9 to 31, 21 to 42, 28 to 84, 36 to 44, 51 to 67, 71 to 91 and 80 to 100. Land on the foot of a ladder to climb straight to the top.' },
      { q: 'Does rolling a 6 give you another turn?', a: 'Yes. Rolling a 6 gives you an extra turn in this game.' },
      { q: 'Can I play Snake and Ladders online with friends?', a: 'Yes. Pick Online Room, create a room, and share the invite link or 6-letter code. Friends join from their own phones, and bots fill any empty seats.' },
      { q: 'Is Snake and Ladders on Arqadex free?', a: 'Yes — free in your browser, no download, no account and no sign-up. It works on phone and computer.' },
    ],
  },
  'draw-guess': {
    description:
      'DRAW & GUESS is Arqadex\'s drawing party game. One player draws a secret word on the canvas while everyone else races to guess it in the chat — the faster you guess, the more points you score. 205 funny words, a 60, 80 or 100-second round timer, letter hints as time runs out, and a leaderboard that crowns the winner after everyone has drawn. Play solo against bots that draw their own doodles, pass-and-play on one device, or open an online room and invite friends. No downloads, no accounts — just draw.',
    howTo: [
      'Pick Solo vs Bots, Pass & Play, or Online Room.',
      'Online Room: tap Create room, share the 6-letter code or invite link, and friends join from their own devices.',
      'When it is your turn to draw, pick 1 of 3 secret words, then draw it on the canvas — colours, brush sizes, eraser, undo and clear are all there. No writing letters!',
      'Everyone else types guesses in the chat. The first correct guesses score the most points.',
      'Turns rotate until everyone has drawn. The highest score on the leaderboard wins — then hit Rematch.',
    ],
    screenshots: ['/games/draw-guess/shot-1.png', '/games/draw-guess/shot-2.png'],
    videos: ['/games/draw-guess/clip-1.mp4'],
    rules: [
      'One player is the drawer each round. The drawer picks 1 of 3 secret words, then draws it on the canvas. The word is hidden from the guessers — only its length shows as blanks.',
      'Guessers type their guesses in the chat. A correct guess scores 150 points plus a speed bonus of up to 200 points for guessing early, plus an order bonus of 50 for the first correct guess, 30 for the second and 10 for the third — up to 400 points per round.',
      'The drawer scores 60 points for every player who guesses correctly.',
      'Letter hints appear as the timer runs out, revealing one letter of the word at a time.',
      'Each round lasts 60, 80 or 100 seconds — chosen when the game starts. When the timer ends, the round ends and the next player draws.',
      'Turns rotate until everyone has drawn 1, 2 or 3 times, depending on the setting. The player with the most points at the end wins.',
      'No writing letters or numbers on the canvas — draw it, do not spell it.',
    ],
    modes: [
      'Solo vs Bots — play right now against computer opponents that draw their own doodles and guess your drawings, 2 to 10 players.',
      'Pass & Play — friends share one device, taking turns to draw while the rest guess.',
      'Online Room — create a room, share the code or invite link, and friends join from their own devices. Empty seats can be filled with bots, and everyone can react with emotes during the game.',
    ],
    tips: [
      'Draw the most recognisable part first — a banana is a curve, a house is a square with a triangle roof.',
      'Guess fast: the speed bonus is worth up to 200 points, so an early guess can be worth double a late one.',
      'As the drawer, keep drawing even after someone guesses — every extra correct guess earns you 60 more points.',
      'Watch the letter hints when you are stuck: one revealed letter can turn a wild guess into the right word.',
    ],
    faqs: [
      { q: 'How many players can play Draw & Guess?', a: '2 to 10 players. You can mix real friends with bots — bots fill empty seats in online rooms and play as opponents in solo mode.' },
      { q: 'How does scoring work in Draw & Guess?', a: 'A correct guess scores 150 points plus a speed bonus of up to 200 points for guessing early, plus 50, 30 or 10 points for being the first, second or third to guess — up to 400 points. The drawer scores 60 points for every player who guesses correctly.' },
      { q: 'Can I play Draw & Guess online with friends?', a: 'Yes. Pick Online Room, tap Create room, and share the invite link or 6-letter code. Friends join from their own phones or computers — no download or sign-up. The host phone runs the room, so it needs to stay online with the game open.' },
      { q: 'What words are in Draw & Guess?', a: '205 funny, easy-to-draw words — animals, food, everyday objects and more. The drawer picks 1 of 3 words each round, so no two games play the same.' },
      { q: 'Can bots draw in Draw & Guess?', a: 'Yes. In Solo vs Bots, the computer opponents draw their own doodles for you to guess, and guess your drawings too.' },
      { q: 'Is Draw & Guess on Arqadex free?', a: 'Yes — completely free, no download, no account and no sign-up. Open the page in any browser on your phone or computer and play.' },
    ],
  },
  'bomb-arena': {
    description:
      'BOMB ARENA is Arqadex\'s chaotic bomb battle arena. Drop timed bombs on a 15×13 grid, blast wooden crates to reveal power-ups, and catch your rivals in cross-shaped explosions and chain reactions. Every player has 3 hearts — lose them all and you are out. The last one standing wins the round. Play solo against crafty bot bombers, pass-and-play on one keyboard, or open an online room and invite friends. 2 to 8 players, rounds of about 3 minutes, no downloads — just play.',
    howTo: [
      'Pick Solo vs Bots, Pass & Play, or Online Room.',
      'Online Room: tap Create room, share the 6-letter code or invite link, and friends join from their own devices.',
      'Move with W A S D or the arrow keys — on touch screens, use the on-screen controls.',
      'Drop a bomb with Space (or the bomb button), then run — it explodes after a short fuse in a cross shape.',
      'Blast wooden crates to reveal power-ups, dodge enemy blasts, and be the last one standing.',
    ],
    screenshots: ['/games/bomb-arena/shot-1.png', '/games/bomb-arena/shot-2.png'],
    videos: ['/games/bomb-arena/clip-1.mp4'],
    rules: [
      'The arena is a 15×13 grid of open floor, solid walls and wooden crates. You can walk on open floor; walls and crates block you.',
      'A bomb explodes after a short timed fuse, blasting in a cross shape — up, down, left and right from where it was dropped. Do not stand in the blast.',
      'Blasts smash wooden crates, set off other bombs in chain reactions, and cost any rival caught in them a heart.',
      'Crates hide power-ups: +Bomb (carry one more bomb at a time), +Blast range (longer explosions), +Speed (move faster) and Shield (blocks one hit).',
      'Every player starts with 3 hearts. Lose all 3 and you are out of the round.',
      'Each round lasts about 3 minutes. The last player with hearts left when the timer ends — or the last one standing — wins the round.',
      'Bots play the same game as you: they place bombs, grab power-ups and run from blasts.',
    ],
    modes: [
      'Solo vs Bots — just you against crafty bot bombers. Pick how many rivals join the arena, 2 to 8 players.',
      'Pass & Play — two players on one keyboard. Player 1 uses W A S D, Player 2 uses the arrow keys. Bots fill the rest of the arena.',
      'Online Room — create a room, share the code or invite link, and friends join from their own devices. Empty seats are filled with bots, and everyone can react with emotes during the game.',
    ],
    tips: [
      'Never stand in the cross: after dropping a bomb, move at least two cells away in a direction the blast does not reach.',
      'Chain reactions are free damage — a bomb next to another bomb sets it off early, so bait rivals into a row of bombs.',
      'Grab +Blast range early: a longer blast clears more crates and catches runners who thought they were safe.',
      'A Shield blocks one hit, so grab it before walking into a crowded fight — it is a free mistake.',
      'When the timer is almost up, play safe: the player with the most hearts left wins, so surviving beats one risky kill.',
    ],
    faqs: [
      { q: 'How many players can play Bomb Arena?', a: '2 to 8 players. You can mix real friends with bots — bots fill empty seats in online rooms and play as rivals in solo mode and pass-and-play.' },
      { q: 'How do bombs work in Bomb Arena?', a: 'Drop a bomb and it explodes after a short timed fuse, blasting in a cross shape — up, down, left and right. Blasts smash crates, trigger other bombs in chain reactions, and cost any player caught in them a heart.' },
      { q: 'What power-ups are in Bomb Arena?', a: 'Crates hide four power-ups: +Bomb lets you carry one more bomb at a time, +Blast range makes your explosions longer, +Speed makes you move faster, and Shield blocks one hit.' },
      { q: 'How do you win a round in Bomb Arena?', a: 'Every player has 3 hearts. Lose all 3 and you are out. Be the last one standing — or have the most hearts left when the roughly 3-minute timer ends — to win the round.' },
      { q: 'Can I play Bomb Arena online with friends?', a: 'Yes. Pick Online Rooms, tap Create room, and share the invite link or 6-letter code. Friends join from their own phones or computers — no download or sign-up. The host phone runs the room, so it needs to stay online with the game open.' },
      { q: 'Is Bomb Arena on Arqadex free?', a: 'Yes — completely free, no download, no account and no sign-up. Open the page in any browser on your phone or computer and play.' },
    ],
  },
  'bluff-master': {
    description:
      'BLUFF MASTER is Arqadex\'s bluffing party game. Every round shows a funny question with one real answer — and everyone secretly writes a fake answer that sounds true. All the answers get shuffled together, everyone votes for the one they think is real, and the best liar walks away with the points. 120 funny questions across Animals, Food, Movies, Science, Funny Facts and Around the World, 3 to 8 players, about 5 to 10 minutes a game. Play solo against cheeky bots, pass-and-play on one phone, or open an online room and invite friends. No downloads, no accounts — just lie well.',
    howTo: [
      'Pick Solo vs Bots, Pass & Play, or Online Room.',
      'Online Room: tap Create room, share the 6-letter code or invite link, and friends join from their own devices.',
      'Every round shows a funny question. Secretly write a fake answer that sounds true — if you actually know the real answer, type it: it counts as a correct pick.',
      'All answers get shuffled together with the real one. Vote for the answer you think is the truth — you cannot vote for your own fake.',
      'Score +100 for spotting the truth, and +50 for every player your fake answer fools. Most points after the final round takes the crown.',
    ],
    screenshots: ['/games/bluff-master/shot-1.png', '/games/bluff-master/shot-2.png'],
    videos: ['/games/bluff-master/clip-1.mp4'],
    rules: [
      'Each round shows a funny question with one real answer. Every player secretly writes a fake answer that sounds believable.',
      'If you actually know the real answer, type it in — it counts as a correct pick.',
      'All fake answers and the real answer are shuffled together and shown to everyone. You cannot vote for your own fake.',
      'Everyone votes for the answer they think is the real one.',
      'Score +100 for spotting the truth, and +50 for every player your fake answer fools.',
      'Games last 5, 8 or 10 rounds — chosen when the game starts. The player with the most points after the final round wins.',
      'In Solo vs Bots you play at a table of 3 to 8 players against cheeky bots; in Pass & Play, 2 to 8 friends share one device and bots can fill the table to at least 4 players.',
    ],
    modes: [
      'Solo vs Bots — just you against a table of cheeky bots. Pick a table of 3 to 8 players and play anytime.',
      'Pass & Play — one phone, 2 to 8 friends. Pass it around and keep your fakes secret. Bots can fill the table to at least 4 players.',
      'Online Room — create a room, share the code or invite link, and friends join from their own devices. Everyone can react with emotes during the game.',
    ],
    tips: [
      'The best fakes are almost true: copy the shape of a real answer — same length, same style, one small twist.',
      'Watch for answers that try too hard — the real answer is often the plainest one on the board.',
      'If you know the real answer, type it in: it counts as a correct pick and nobody can fool you that round.',
      'Learn your friends: the player who always writes long, fancy fakes is bluffing — the short confident one might be telling the truth.',
    ],
    faqs: [
      { q: 'How many players can play Bluff Master?', a: '3 to 8 players. You can mix real friends with bots — bots fill empty seats in online rooms and play as opponents in solo mode and pass-and-play.' },
      { q: 'How does scoring work in Bluff Master?', a: 'You score +100 for spotting the real answer, and +50 for every player your fake answer fools. If you actually know the real answer, typing it counts as a correct pick. The most points after the final round wins.' },
      { q: 'What questions are in Bluff Master?', a: '120 funny questions across 6 categories: Animals, Food, Movies, Science, Funny Facts and Around the World. Every round picks a fresh question, so no two games play the same.' },
      { q: 'How long is a game of Bluff Master?', a: 'About 5 to 10 minutes. Games last 5, 8 or 10 rounds — you choose when the game starts.' },
      { q: 'Can I play Bluff Master online with friends?', a: 'Yes. Pick Online Room, tap Create room, and share the invite link or 6-letter code. Friends join from their own phones or computers — no download or sign-up. The host phone runs the room, so it needs to stay online with the game open.' },
      { q: 'Is Bluff Master on Arqadex free?', a: 'Yes — completely free, no download, no account and no sign-up. Open the page in any browser on your phone or computer and play.' },
    ],
  },
  'mini-mayhem': {
    description:
      'MINI MAYHEM is Arqadex\'s chaotic obstacle-course race. 2 to 12 racers sprint through a side-scrolling course of moving platforms, spike pits, swinging hammers and falling rocks while the Mayhem Wall advances behind them — fall behind the wall and you are out. Placement points go 60 for first down to 10 for sixth, plus a finish bonus, and the most points across the race wins. Play solo against bots, pass-and-play on one device, or open an online room and invite friends. No downloads, no accounts — just run.',
    howTo: [
      'Pick Solo vs Bots, Pass & Play, or Online Room.',
      'Online Room: tap Create room, share the 6-letter code or invite link, and friends join from their own devices.',
      'Run, jump and time your moves — moving platforms carry you forward, spike pits and hammers punish bad timing.',
      'Stay ahead of the Mayhem Wall: it keeps advancing, and anyone it catches is out of the race.',
      'Finish as high as you can — 60 points for first place down to 10 for sixth, plus a finish bonus. Most points wins.',
    ],
    screenshots: ['/games/mini-mayhem/shot-1.png', '/games/mini-mayhem/shot-2.png'],
    videos: ['/games/mini-mayhem/clip-1.mp4'],
    rules: [
      'The course is a side-scrolling obstacle run: moving platforms, spike pits, swinging hammers and falling rocks.',
      'The Mayhem Wall advances from behind. If it catches you, you are out of that race.',
      'Placement points are 60 for first, 50 for second, 40 for third, 30 for fourth, 20 for fifth and 10 for sixth, plus a finish bonus.',
      'Racers who fall into a pit or get knocked out score nothing for that race.',
      'In Solo vs Bots you race against computer opponents; in Pass & Play, friends share one device; in Online Rooms, friends join from their own devices and bots fill empty seats.',
    ],
    modes: [
      'Solo vs Bots — race right now against computer opponents, 2 to 12 racers.',
      'Pass & Play — friends share one device and take turns racing the course.',
      'Online Room — create a room, share the code or invite link, and friends join from their own devices. Empty seats are filled with bots, and everyone can react with emotes during the race.',
    ],
    tips: [
      'Time your jumps to the hammers — a swing you run into costs more than the second you save.',
      'Moving platforms are free speed: ride them instead of running the gaps.',
      'Do not sprint blindly at the start — the first pit catches the impatient.',
      'Watch the wall, not just the finish: surviving beats one risky overtake.',
    ],
    faqs: [
      { q: 'How many players can play Mini Mayhem?', a: '2 to 12 racers. You can mix real friends with bots — bots fill empty seats in online rooms and race as opponents in solo mode.' },
      { q: 'What is the Mayhem Wall?', a: 'A wall that advances from behind the racers through the whole course. If it catches you, you are out of that race.' },
      { q: 'How does scoring work in Mini Mayhem?', a: 'Placement points are 60 for first, 50 for second, 40 for third, 30 for fourth, 20 for fifth and 10 for sixth, plus a finish bonus. The most points across the race wins.' },
      { q: 'What obstacles are in Mini Mayhem?', a: 'Moving platforms, spike pits, swinging hammers and falling rocks — plus the advancing Mayhem Wall behind you.' },
      { q: 'Can I play Mini Mayhem online with friends?', a: 'Yes. Pick Online Room, tap Create room, and share the invite link or 6-letter code. Friends join from their own phones or computers — no download or sign-up. The host phone runs the room, so it needs to stay online with the game open.' },
      { q: 'Is Mini Mayhem on Arqadex free?', a: 'Yes — completely free, no download, no account and no sign-up. Open the page in any browser on your phone or computer and play.' },
    ],
  },
  'quiz-royale': {
    description:
      'QUIZ ROYALE is Arqadex\'s fast trivia battle. Ten questions per game, fifteen seconds each, drawn from 156 questions across Movies, Gaming, Science, General Knowledge, Sports and Music. A correct answer scores 500 points plus up to 500 speed points for answering early, with a streak bonus for consecutive correct answers. Play solo against bots, pass-and-play on one device, or open an online room and invite friends. 2 to 12 players, no downloads — just answer.',
    howTo: [
      'Pick Solo vs Bots, Pass & Play, or Online Room.',
      'Online Room: tap Create room, share the 6-letter code or invite link, and friends join from their own devices.',
      'Each question gives you 15 seconds. Pick one of the four answers — or tap fast, because speed pays.',
      'Correct answers score 500 points plus up to 500 speed points. Chain correct answers for a streak bonus.',
      'Ten questions, highest score at the end takes the crown.',
    ],
    screenshots: ['/games/quiz-royale/shot-1.png', '/games/quiz-royale/shot-2.png'],
    videos: ['/games/quiz-royale/clip-1.mp4'],
    rules: [
      'Every game has 10 questions, each with 15 seconds on the clock and four possible answers.',
      'A correct answer scores 500 points plus a speed bonus of up to 500 points — the faster you answer, the more you score.',
      'Consecutive correct answers build a streak bonus on top of the question points.',
      'A wrong answer or a timeout scores nothing for that question, and breaks your streak.',
      'Questions come from 156 across 6 categories: Movies, Gaming, Science, General Knowledge, Sports and Music.',
      'The player with the most points after 10 questions wins.',
    ],
    modes: [
      'Solo vs Bots — quiz right now against computer opponents, 2 to 12 players.',
      'Pass & Play — friends share one device and take turns answering.',
      'Online Room — create a room, share the code or invite link, and friends join from their own devices. Empty seats are filled with bots, and everyone can react with emotes during the game.',
    ],
    tips: [
      'Answer fast when you are sure — the speed bonus can be worth as much as the answer itself.',
      'When you are unsure, use the full 15 seconds: a slow correct answer beats a fast wrong one and keeps your streak alive.',
      'Streaks compound, so protect them — one careless guess costs the bonus on every question after it.',
      'Learn the categories you are weak in: the same 156 questions keep coming back.',
    ],
    faqs: [
      { q: 'How many players can play Quiz Royale?', a: '2 to 12 players. You can mix real friends with bots — bots fill empty seats in online rooms and quiz as opponents in solo mode.' },
      { q: 'How does scoring work in Quiz Royale?', a: 'A correct answer scores 500 points plus up to 500 speed points for answering early, with a streak bonus for consecutive correct answers. Wrong answers and timeouts score nothing.' },
      { q: 'How many questions are in Quiz Royale?', a: '156 questions across 6 categories — Movies, Gaming, Science, General Knowledge, Sports and Music. Each game asks 10 of them.' },
      { q: 'How long do I get per question?', a: '15 seconds per question. Answering faster earns a bigger speed bonus.' },
      { q: 'Can I play Quiz Royale online with friends?', a: 'Yes. Pick Online Room, tap Create room, and share the invite link or 6-letter code. Friends join from their own phones or computers — no download or sign-up. The host phone runs the room, so it needs to stay online with the game open.' },
      { q: 'Is Quiz Royale on Arqadex free?', a: 'Yes — completely free, no download, no account and no sign-up. Open the page in any browser on your phone or computer and play.' },
    ],
  },
  'word-clash': {
    description:
      'WORD CLASH is Arqadex\'s fast word duel. A prompt word appears and you have 12 seconds to type a related word — match another player and you both clash out, type something unrelated or run out of time and you are eliminated. 162 prompt words across 6 categories, last one standing wins — or the most rounds won takes it. Play solo against bots, pass-and-play on one device, or open an online room and invite friends. 2 to 8 players, no downloads — just think.',
    howTo: [
      'Pick Solo vs Bots, Pass & Play, or Online Room.',
      'Online Room: tap Create room, share the 6-letter code or invite link, and friends join from their own devices.',
      'A prompt word appears. Type a word related to it and hit enter — you have 12 seconds.',
      'If another player types the same word, you both clash out. If your word is unrelated or time runs out, you are eliminated.',
      'Last one standing wins the round. Most rounds won takes the game.',
    ],
    screenshots: ['/games/word-clash/shot-1.png', '/games/word-clash/shot-2.png'],
    videos: ['/games/word-clash/clip-1.mp4'],
    rules: [
      'Each round shows one prompt word from 162 across 6 categories. Every player has 12 seconds to type a related word.',
      'If two or more players type the same word, they clash — both are out of that round.',
      'A word that is not related to the prompt, or no word before the timer ends, eliminates that player.',
      'The last player still standing wins the round.',
      'The player who wins the most rounds wins the game.',
    ],
    modes: [
      'Solo vs Bots — clash right now against computer opponents, 2 to 8 players.',
      'Pass & Play — friends share one device and take turns typing.',
      'Online Room — create a room, share the code or invite link, and friends join from their own devices. Empty seats are filled with bots, and everyone can react with emotes during the game.',
    ],
    tips: [
      'Pick a related word nobody else will think of — the obvious answer is the one that clashes.',
      'Obscure but true beats clever but wrong: unrelated words eliminate you outright.',
      'Use the full 12 seconds when the prompt is hard — a late good word beats an early clash.',
      'Watch what others play: the words that survived tell you what the room thinks is related.',
    ],
    faqs: [
      { q: 'How many players can play Word Clash?', a: '2 to 8 players. You can mix real friends with bots — bots fill empty seats in online rooms and play as opponents in solo mode.' },
      { q: 'What happens when two players type the same word?', a: 'They clash — both are out of that round. That is why the obvious answer is the dangerous one.' },
      { q: 'How long do I get to answer?', a: '12 seconds per round. Type a related word and hit enter before the timer ends.' },
      { q: 'How do you win Word Clash?', a: 'Be the last one standing in a round. The player who wins the most rounds wins the game.' },
      { q: 'Can I play Word Clash online with friends?', a: 'Yes. Pick Online Room, tap Create room, and share the invite link or 6-letter code. Friends join from their own phones or computers — no download or sign-up. The host phone runs the room, so it needs to stay online with the game open.' },
      { q: 'Is Word Clash on Arqadex free?', a: 'Yes — completely free, no download, no account and no sign-up. Open the page in any browser on your phone or computer and play.' },
    ],
  },
  'reflex-rush': {
    description:
      'REFLEX RUSH is Arqadex\'s reaction-time duel. The pad sits red for a random 2 to 5 seconds, then flips green — slam it the instant it turns. Your time is measured in milliseconds, and a false start costs you an 800ms penalty. Five rounds, lowest total time wins. Play solo against bots, pass-and-play on one device, or open an online room and invite friends. 2 to 10 players, no downloads — just react.',
    howTo: [
      'Pick Solo vs Bots, Pass & Play, or Online Room.',
      'Online Room: tap Create room, share the 6-letter code or invite link, and friends join from their own devices.',
      'Wait on red. The pad turns green after a random 2 to 5 seconds — tap it the instant it flips.',
      'Do not tap early: a false start costs an 800ms penalty on that round.',
      'Five rounds, lowest total time wins.',
    ],
    screenshots: ['/games/reflex-rush/shot-1.png', '/games/reflex-rush/shot-2.png'],
    videos: ['/games/reflex-rush/clip-1.mp4'],
    rules: [
      'Each round starts on red. After a random wait of 2 to 5 seconds the pad turns green.',
      'Your reaction time is measured in milliseconds from green to your tap.',
      'Tapping while the pad is still red is a false start and adds an 800ms penalty to that round.',
      'Every player plays 5 rounds. The lowest total time across all 5 rounds wins.',
      'In Solo vs Bots the bots post their own reaction times; in Pass & Play and Online Rooms, everyone taps their own pad.',
    ],
    modes: [
      'Solo vs Bots — react right now against computer opponents, 2 to 10 players.',
      'Pass & Play — friends share one device and take turns on the pad.',
      'Online Room — create a room, share the code or invite link, and friends join from their own devices. Empty seats are filled with bots, and everyone can react with emotes during the game.',
    ],
    tips: [
      'Do not guess the green — the wait is random every round, so guessing earns the 800ms penalty.',
      'Rest your finger on the pad and watch the colour, not the timer — there is no countdown to read.',
      'Stay calm after a bad round: five rounds means one slip does not end the game.',
      'Your first round sets the pace — a clean start keeps the pressure on everyone else.',
    ],
    faqs: [
      { q: 'How many players can play Reflex Rush?', a: '2 to 10 players. You can mix real friends with bots — bots fill empty seats in online rooms and post their own reaction times in solo mode.' },
      { q: 'How long is the wait before green?', a: 'Random — between 2 and 5 seconds every round, so you cannot predict it.' },
      { q: 'What happens if I tap too early?', a: 'That is a false start and it costs an 800ms penalty on that round.' },
      { q: 'How do you win Reflex Rush?', a: 'Lowest total time across 5 rounds wins. Every millisecond counts.' },
      { q: 'Can I play Reflex Rush online with friends?', a: 'Yes. Pick Online Room, tap Create room, and share the invite link or 6-letter code. Friends join from their own phones or computers — no download or sign-up. The host phone runs the room, so it needs to stay online with the game open.' },
      { q: 'Is Reflex Rush on Arqadex free?', a: 'Yes — completely free, no download, no account and no sign-up. Open the page in any browser on your phone or computer and play.' },
    ],
  },
  'chess-blitz': {
    description:
      'CHESS BLITZ is Arqadex\'s fast chess. Real chess on a 1, 3 or 5-minute clock, with every rule enforced — legal moves, checkmate, stalemate, castling, en passant, promotion, and fifty-move, threefold-repetition and insufficient-material draws. Flag your opponent on time or mate them on the board. Play solo against a bot, pass-and-play on one device, or open an online room and invite a friend — or spectate a live game. 2 players, no downloads — just play.',
    howTo: [
      'Pick Solo vs Bot, Pass & Play, Online Room, or Spectate.',
      'Online Room: tap Create room, share the 6-letter code or invite link, and your opponent joins from their own device.',
      'Choose your clock: 1, 3 or 5 minutes a side. Tap a piece to see its legal moves, tap a square to move.',
      'Castle, capture en passant, and promote pawns — all the real rules apply.',
      'Checkmate your opponent, or flag them when their clock hits zero. Offer a draw or resign anytime.',
    ],
    screenshots: ['/games/chess-blitz/shot-1.png', '/games/chess-blitz/shot-2.png'],
    videos: ['/games/chess-blitz/clip-1.mp4'],
    rules: [
      'Full chess rules apply: legal moves only, checkmate, stalemate, castling, en passant and promotion, including underpromotion.',
      'Draws are recognised: stalemate, fifty-move rule, threefold repetition and insufficient material.',
      'Each side gets 1, 3 or 5 minutes, chosen when the game starts. If your clock hits zero, you lose on time.',
      'Moves are recorded in SAN notation so you can follow the whole game.',
      'You can offer a draw or resign at any time. Rematches swap colours.',
      'In Online Rooms a third player can spectate the live game instead of playing.',
    ],
    modes: [
      'Solo vs Bot — play right now against the computer on your choice of clock.',
      'Pass & Play — two players, one device, taking turns on the same board.',
      'Online Room — create a room, share the code or invite link, and your opponent joins from their own device. Spectate lets a friend watch a live game.',
    ],
    tips: [
      'On a 1-minute clock, play fast and safe — a blunder costs less than the 30 seconds you would spend finding the perfect move.',
      'Castle early: a safe king lets you attack without watching your own back.',
      'Watch the clock as much as the board — flagging wins games that the position would lose.',
      'In the endgame, push a passed pawn: promotion pressure wins more blitz games than clever tactics.',
    ],
    faqs: [
      { q: 'How many players can play Chess Blitz?', a: '2 players — you and one opponent, human or bot. A third player can spectate an online game.' },
      { q: 'What time controls are in Chess Blitz?', a: '1, 3 or 5 minutes per side, chosen when the game starts. Run out of time and you lose on time.' },
      { q: 'Are all chess rules enforced?', a: 'Yes — legal moves, checkmate, stalemate, castling, en passant, promotion, and fifty-move, threefold-repetition and insufficient-material draws.' },
      { q: 'Can I spectate a game?', a: 'Yes. Online rooms offer a Spectate option — join a live game as a watcher instead of a player.' },
      { q: 'Can I play Chess Blitz online with a friend?', a: 'Yes. Pick Online Room, tap Create room, and share the invite link or 6-letter code. Your friend joins from their own phone or computer — no download or sign-up. The host phone runs the room, so it needs to stay online with the game open.' },
      { q: 'Is Chess Blitz on Arqadex free?', a: 'Yes — completely free, no download, no account and no sign-up. Open the page in any browser on your phone or computer and play.' },
    ],
  },
  'connect-4-battle': {
    description:
      'CONNECT 4 BATTLE is Arqadex\'s take on the classic. Drop discs into a 7×6 board, build a line of four — across, down, or diagonal — and block your rival from doing the same. Falling-disc animation, hover previews, and a hard bot that thinks ahead with minimax. Play solo against the bot, pass-and-play on one device, or open an online room and invite a friend. 2 players, no downloads — just drop.',
    howTo: [
      'Pick Solo vs Bot, Pass & Play, or Online Room.',
      'Online Room: tap Create room, share the 6-letter code or invite link, and your opponent joins from their own device.',
      'Tap a column to drop your disc — it falls to the lowest free row.',
      'Build four in a row: across, down, or diagonal. Block your rival from doing the same.',
      'First to four wins. A full board with no line is a draw.',
    ],
    screenshots: ['/games/connect-4-battle/shot-1.png', '/games/connect-4-battle/shot-2.png'],
    videos: ['/games/connect-4-battle/clip-1.mp4'],
    rules: [
      'The board is 7 columns by 6 rows. Discs fall to the lowest free row in the column you pick.',
      'Win by getting four of your discs in a row — horizontally, vertically, or diagonally.',
      'You must block: if your rival has three in a row with an open end, they win on their next move.',
      'If the board fills with no four in a row, the game is a draw.',
      'The Hard bot thinks ahead with minimax — it spots your threats and sets traps of its own.',
    ],
    modes: [
      'Solo vs Bot — play right now against the computer, with an easy or hard bot.',
      'Pass & Play — two players, one device, taking turns dropping discs.',
      'Online Room — create a room, share the code or invite link, and your opponent joins from their own device.',
    ],
    tips: [
      'Take the centre columns first — they are part of the most possible lines of four.',
      'Always check your rival\'s three-in-a-row before building your own.',
      'Build two threats at once: one block cannot stop both.',
      'Against the Hard bot, do not drop a disc that hands it a diagonal — it will see it.',
    ],
    faqs: [
      { q: 'How many players can play Connect 4 Battle?', a: '2 players — you and one opponent, human or bot.' },
      { q: 'How do you win Connect 4?', a: 'Get four of your discs in a row — across, down, or diagonal — before your rival does.' },
      { q: 'What is the board size?', a: '7 columns by 6 rows, the classic Connect 4 board. Discs fall to the lowest free row.' },
      { q: 'How hard is the bot?', a: 'The Hard bot uses minimax — it thinks several moves ahead, blocks your threats and sets its own traps.' },
      { q: 'Can I play Connect 4 online with a friend?', a: 'Yes. Pick Online Room, tap Create room, and share the invite link or 6-letter code. Your friend joins from their own phone or computer — no download or sign-up. The host phone runs the room, so it needs to stay online with the game open.' },
      { q: 'Is Connect 4 Battle on Arqadex free?', a: 'Yes — completely free, no download, no account and no sign-up. Open the page in any browser on your phone or computer and play.' },
    ],
  },
  'sea-battle': {
    description:
      'SEA BATTLE is Arqadex\'s battleships duel. Place your fleet on a 10×10 grid — carrier (5), battleship (4), cruiser (3), submarine (3), destroyer (2) — then call your shots one square at a time and sink the enemy fleet before yours goes down. Tap to place, rotate your ships, or let the game place a random fleet. A hard bot hunts with parity targeting and follows up hits along a line. Battle log and accuracy stats keep score. Play solo against the bot, pass-and-play on one device, or open an online room and invite a friend. 2 players, no downloads — just fire.',
    howTo: [
      'Pick Solo vs Bot, Pass & Play, or Online Room.',
      'Online Room: tap Create room, share the 6-letter code or invite link, and your opponent joins from their own device.',
      'Place your 5 ships: tap a square, rotate to change direction, or tap Random fleet.',
      'Tap an enemy square to fire. A hit marks red, a miss marks white — sink a whole ship to remove it.',
      'Sink all 5 enemy ships before yours are sunk. Most accurate captain wins the honours.',
    ],
    screenshots: ['/games/sea-battle/shot-1.png', '/games/sea-battle/shot-2.png'],
    videos: ['/games/sea-battle/clip-1.mp4'],
    rules: [
      'Each side places 5 ships on a 10×10 grid: carrier (5 squares), battleship (4), cruiser (3), submarine (3), destroyer (2). Ships cannot overlap or touch the grid edge.',
      'Players take turns firing one shot at one enemy square per turn.',
      'A hit is marked on the square; when every square of a ship is hit, the ship sinks.',
      'The first player to sink all 5 enemy ships wins the battle.',
      'The Hard bot hunts with parity targeting — it checks every other square first — and when it scores a hit it follows the line to finish the ship.',
    ],
    modes: [
      'Solo vs Bot — battle right now against the computer, with an easy or hard bot.',
      'Pass & Play — two players, one device, taking turns firing on each other\'s fleets.',
      'Online Room — create a room, share the code or invite link, and your opponent joins from their own device.',
    ],
    tips: [
      'Spread your ships: clustered ships let one lucky run of hits sink two at once.',
      'Hunt in a checkerboard pattern — ships are at least 2 long, so every other square finds them faster.',
      'When you score a hit, fire around it immediately — a ship is nearby and the line tells you its direction.',
      'Watch your accuracy stat: a patient captain who misses less wins more battles.',
    ],
    faqs: [
      { q: 'How many players can play Sea Battle?', a: '2 players — you and one opponent, human or bot.' },
      { q: 'What ships are in Sea Battle?', a: 'Five ships: carrier (5 squares), battleship (4), cruiser (3), submarine (3) and destroyer (2).' },
      { q: 'How do you win Sea Battle?', a: 'Sink all 5 enemy ships before your opponent sinks yours.' },
      { q: 'Can I place my ships randomly?', a: 'Yes — tap Random fleet and the game places all 5 ships for you, or place each one by tapping and rotating.' },
      { q: 'Can I play Sea Battle online with a friend?', a: 'Yes. Pick Online Room, tap Create room, and share the invite link or 6-letter code. Your friend joins from their own phone or computer — no download or sign-up. The host phone runs the room, so it needs to stay online with the game open.' },
      { q: 'Is Sea Battle on Arqadex free?', a: 'Yes — completely free, no download, no account and no sign-up. Open the page in any browser on your phone or computer and play.' },
    ],
  },
  'ultimate-tic-tac-toe': {
    description:
      'ULTIMATE TIC TAC TOE is tic tac toe, nine times over. A 3×3 grid of mini-boards: your move sends your rival to the matching board, and winning a mini-board claims it for you. Win three claimed boards in a row to take the whole game. If you are sent to a finished board, you get a free move anywhere. Play solo against the bot, pass-and-play on one device, or open an online room and invite a friend. 2 players, no downloads — just think.',
    howTo: [
      'Pick Solo vs Bot, Pass & Play, or Online Room.',
      'Online Room: tap Create room, share the 6-letter code or invite link, and your opponent joins from their own device.',
      'Tap a cell in the active mini-board. Your cell sends your rival to the matching board — top-left cell sends them to the top-left board, and so on.',
      'Win a mini-board by getting three in a row in it. A claimed board locks and counts toward the big win.',
      'Win three claimed boards in a row — across, down, or diagonal — to take the game.',
    ],
    screenshots: ['/games/ultimate-tic-tac-toe/shot-1.png', '/games/ultimate-tic-tac-toe/shot-2.png'],
    videos: ['/games/ultimate-tic-tac-toe/clip-1.mp4'],
    rules: [
      'The game is a 3×3 grid of mini tic-tac-toe boards, each 3×3.',
      'Your move sends your opponent to the mini-board that matches the cell you played: the top-left cell of a board sends them to the top-left board.',
      'Win a mini-board with three in a row inside it to claim it. A claimed board locks — no more moves can be played in it.',
      'If you are sent to a board that is already claimed or full, you may play a free move in any open board.',
      'Win three claimed boards in a row — across, down, or diagonal — to win the game. If all boards fill with no three in a row, it is a draw.',
    ],
    modes: [
      'Solo vs Bot — play right now against the computer.',
      'Pass & Play — two players, one device, taking turns on the same grid.',
      'Online Room — create a room, share the code or invite link, and your opponent joins from their own device.',
    ],
    tips: [
      'Think one move ahead: the cell you play chooses your rival\'s next board, so send them somewhere harmless.',
      'Never hand your rival a board where they can win it in one move.',
      'Claim the centre board early — it is part of the most winning lines.',
      'A free move is a gift: use it to claim a board, not to fill a random cell.',
    ],
    faqs: [
      { q: 'How many players can play Ultimate Tic Tac Toe?', a: '2 players — you and one opponent, human or bot.' },
      { q: 'How does Ultimate Tic Tac Toe work?', a: 'Nine mini tic-tac-toe boards in a 3×3 grid. The cell you play sends your rival to the matching board. Win a board to claim it, and win three claimed boards in a row to win the game.' },
      { q: 'What if I am sent to a finished board?', a: 'You get a free move — play in any open board you like.' },
      { q: 'How do you claim a board?', a: 'Get three in a row inside that mini-board. A claimed board locks and counts toward the big three-in-a-row.' },
      { q: 'Can I play Ultimate Tic Tac Toe online with a friend?', a: 'Yes. Pick Online Room, tap Create room, and share the invite link or 6-letter code. Your friend joins from their own phone or computer — no download or sign-up. The host phone runs the room, so it needs to stay online with the game open.' },
      { q: 'Is Ultimate Tic Tac Toe on Arqadex free?', a: 'Yes — completely free, no download, no account and no sign-up. Open the page in any browser on your phone or computer and play.' },
    ],
  },
  'neon-drift-battle': {
    description:
      'NEON DRIFT BATTLE is Arqadex\'s glowing car battle. 2 to 8 cars drift around a neon arena with momentum steering and handbrake slides — hit the boost pads, grab boost orbs, dodge the oil slicks, and ram rivals at high speed to knock them out. Every car has 3 lives, rounds last 3 or 5 rounds, and placement plus KO points decide the winner. Play solo against bots, pass-and-play on one device, or open an online room and invite friends. No downloads — just drift.',
    howTo: [
      'Pick Solo vs Bots, Pass & Play, or Online Room.',
      'Online Room: tap Create room, share the 6-letter code or invite link, and friends join from their own devices.',
      'Steer with momentum — hold the handbrake to slide through corners, and use boost pads and orbs for speed.',
      'Ram rivals at high speed to knock out one of their 3 lives. Oil slicks spin cars out — dodge them.',
      'Survive the round, score placement and KO points, and take the most points after 3 or 5 rounds.',
    ],
    screenshots: ['/games/neon-drift-battle/shot-1.png', '/games/neon-drift-battle/shot-2.png'],
    videos: ['/games/neon-drift-battle/clip-1.mp4'],
    rules: [
      'The arena holds 2 to 8 cars. Every car starts with 3 lives.',
      'A high-speed ram knocks out one life from the car you hit. Lose all 3 lives and you are out of the round.',
      'Boost pads and boost orbs give you extra speed; oil slicks make cars spin out.',
      'Rounds last 3 or 5 rounds, chosen when the game starts. Placement and KO points are scored each round.',
      'The player with the most points after the final round wins.',
    ],
    modes: [
      'Solo vs Bots — drift right now against computer opponents, 2 to 8 cars.',
      'Pass & Play — friends share one device and take turns in the arena.',
      'Online Room — create a room, share the code or invite link, and friends join from their own devices. Empty seats are filled with bots, and everyone can react with emotes during the race.',
    ],
    tips: [
      'Save your boost for the straight after a corner — top speed on a bend just slides you into the wall.',
      'Ram from behind at full speed: side taps bounce off, rear hits at speed knock lives out.',
      'Oil slicks are traps for chasers — if someone is on your tail, lead them across one.',
      'Do not chase KOs when you are down to one life — surviving the round is worth more than one more hit.',
    ],
    faqs: [
      { q: 'How many players can play Neon Drift Battle?', a: '2 to 8 cars. You can mix real friends with bots — bots fill empty seats in online rooms and race as opponents in solo mode.' },
      { q: 'How do you knock out a rival?', a: 'Ram them at high speed — a fast hit costs them one of their 3 lives. Lose all 3 and they are out of the round.' },
      { q: 'What are boost pads and oil slicks?', a: 'Boost pads and orbs give you extra speed; oil slicks spin cars out. Both sit on the arena floor — use one, dodge the other.' },
      { q: 'How long is a game?', a: '3 or 5 rounds, chosen when the game starts. Placement and KO points across all rounds decide the winner.' },
      { q: 'Can I play Neon Drift Battle online with friends?', a: 'Yes. Pick Online Room, tap Create room, and share the invite link or 6-letter code. Friends join from their own phones or computers — no download or sign-up. The host phone runs the room, so it needs to stay online with the game open.' },
      { q: 'Is Neon Drift Battle on Arqadex free?', a: 'Yes — completely free, no download, no account and no sign-up. Open the page in any browser on your phone or computer and play.' },
    ],
  },
  'snake-royale': {
    description:
      'SNAKE ROYALE is Arqadex\'s neon snake battle. 2 to 12 snakes share one glowing arena — steer with momentum, eat to grow, and do not crash into anyone. Special food grants a crash shield, fills your boost meter, or scores a +50 gem. Timed rounds of 3, 4 or 5 minutes across 3 or 5 rounds, with an elimination feed and a leaderboard that crowns the longest survivor. Play solo against bots, pass-and-play on one device, or open an online room and invite friends. No downloads — just slither.',
    howTo: [
      'Pick Solo vs Bots, Pass & Play, or Online Room.',
      'Online Room: tap Create room, share the 6-letter code or invite link, and friends join from their own devices.',
      'Steer your snake with momentum — eat food to grow longer and score.',
      'Grab special food: a crash shield that saves you once, a boost meter for bursts of speed, or a +50 gem.',
      'Do not crash into another snake or the arena edge. Survive the round and climb the leaderboard.',
    ],
    screenshots: ['/games/snake-royale/shot-1.png', '/games/snake-royale/shot-2.png'],
    videos: ['/games/snake-royale/clip-1.mp4'],
    rules: [
      'The arena holds 2 to 12 snakes at once. Eat food to grow longer and score points.',
      'Crashing into another snake or the arena edge eliminates you from the round.',
      'Special food appears in the arena: a crash shield that saves you from one crash, a boost meter for speed bursts, and a +50 gem.',
      'Rounds last 3, 4 or 5 minutes, and games run 3 or 5 rounds — chosen when the game starts.',
      'The elimination feed shows every crash live, and the leaderboard ranks survivors by score.',
    ],
    modes: [
      'Solo vs Bots — slither right now against computer opponents, 2 to 12 snakes.',
      'Pass & Play — friends share one device and take turns in the arena.',
      'Online Room — create a room, share the code or invite link, and friends join from their own devices. Empty seats are filled with bots, and everyone can react with emotes during the game.',
    ],
    tips: [
      'A longer snake scores more but turns wider — grow in open space, not in the crowd.',
      'Save your boost for escapes, not chases: a burst out of a trap beats a burst into one.',
      'The crash shield is a free mistake — grab it before threading a busy gap.',
      'Cut across a rival\'s path to force them into your body — but only when you have room to turn away.',
    ],
    faqs: [
      { q: 'How many players can play Snake Royale?', a: '2 to 12 snakes. You can mix real friends with bots — bots fill empty seats in online rooms and slither as opponents in solo mode.' },
      { q: 'What does the special food do?', a: 'A crash shield saves you from one crash, the boost meter gives you bursts of speed, and a gem scores +50 points.' },
      { q: 'How long is a game of Snake Royale?', a: 'Rounds last 3, 4 or 5 minutes, and games run 3 or 5 rounds — you choose when the game starts.' },
      { q: 'What happens when I crash?', a: 'You are eliminated from that round, and the elimination feed announces it to everyone.' },
      { q: 'Can I play Snake Royale online with friends?', a: 'Yes. Pick Online Room, tap Create room, and share the invite link or 6-letter code. Friends join from their own phones or computers — no download or sign-up. The host phone runs the room, so it needs to stay online with the game open.' },
      { q: 'Is Snake Royale on Arqadex free?', a: 'Yes — completely free, no download, no account and no sign-up. Open the page in any browser on your phone or computer and play.' },
    ],
  },
  'tank-wars': {
    description:
      'TANK WARS is Arqadex\'s destructible tank battle. Roll into an arena where brick walls take 3 hits and steel never breaks, grab Rapid Fire, Big Shells, Shield, Speed and Repair, and blast rivals in free-for-all or Red-vs-Blue team battles. Rounds last 3, 4 or 5 minutes and the first side to 2 round wins takes the match. Play solo against bots, pass-and-play on one device, or open an online room and invite friends. 2 to 8 players, no downloads — just roll in.',
    howTo: [
      'Pick Solo vs Bots, Pass & Play, or Online Room.',
      'Online Room: tap Create room, share the 6-letter code or invite link, and friends join from their own devices.',
      'Drive with the keys or the touch joystick, aim with the mouse or the fire button, and shoot.',
      'Blast brick walls to open new lines of fire — steel walls never break, so use them as cover.',
      'Grab upgrades from the arena, win the round, and take the match by winning 2 rounds first.',
    ],
    screenshots: ['/games/tank-wars/shot-1.png', '/games/tank-wars/shot-2.png'],
    videos: ['/games/tank-wars/clip-1.mp4'],
    rules: [
      'The arena is destructible: brick walls take 3 hits to break, steel walls are permanent cover.',
      'Five upgrades spawn in the arena: Rapid Fire, Big Shells, Shield, Speed and Repair.',
      'Rounds last 3, 4 or 5 minutes, chosen when the game starts. The side with the most tanks standing — or the most points — wins the round.',
      'First to 2 round wins takes the match.',
      'Two modes: free-for-all, where every tank fights alone, and Red-vs-Blue team battle.',
    ],
    modes: [
      'Solo vs Bots — battle right now against computer opponents, 2 to 8 tanks.',
      'Pass & Play — friends share one device and take turns in the arena.',
      'Online Room — create a room, share the code or invite link, and friends join from their own devices. Empty seats are filled with bots, and everyone can react with emotes during the battle.',
    ],
    tips: [
      'Brick is a door, steel is a wall: blast through brick to flank, hide behind steel to reload.',
      'Grab Shield before pushing into a crowded fight — it is a free mistake.',
      'Big Shells break brick in one hit, so they open the map faster than anything else.',
      'In team battles, focus fire: two tanks shooting one rival delete it before it can repair.',
    ],
    faqs: [
      { q: 'How many players can play Tank Wars?', a: '2 to 8 players. You can mix real friends with bots — bots fill empty seats in online rooms and fight as opponents in solo mode.' },
      { q: 'What upgrades are in Tank Wars?', a: 'Five: Rapid Fire, Big Shells, Shield, Speed and Repair. They spawn in the arena during the battle.' },
      { q: 'Can you destroy the arena?', a: 'Brick walls take 3 hits to break. Steel walls never break — use them as permanent cover.' },
      { q: 'How do you win a match?', a: 'Win rounds by having the most tanks standing or the most points when the timer ends. First to 2 round wins takes the match.' },
      { q: 'Can I play Tank Wars online with friends?', a: 'Yes. Pick Online Room, tap Create room, and share the invite link or 6-letter code. Friends join from their own phones or computers — no download or sign-up. The host phone runs the room, so it needs to stay online with the game open.' },
      { q: 'Is Tank Wars on Arqadex free?', a: 'Yes — completely free, no download, no account and no sign-up. Open the page in any browser on your phone or computer and play.' },
    ],
  },
  'bottle-blast': {
    description:
      'BOTTLE BLAST is Arqadex\'s stone-throw bottle shooting game. Aim your throw, smash stacked bottles, and clear every level — with music playing while you throw and a blast sound every time a bottle shatters. Play solo adventure levels, chase a high score in endless mode, pass-and-play on one device, or open an online room and invite friends. 2 to 8 players, no downloads — just aim, throw, blast.',
    howTo: [
      'Pick Solo Adventure, Endless, Pass & Play, or Online Room.',
      'Online Room: tap Create room, share the 6-letter code or invite link, and friends join from their own devices.',
      'Aim with your finger or mouse, then throw the stone at the bottles.',
      'Smash every bottle to clear the level — some bottles need a harder hit.',
      'Chain blasts for combos and climb the leaderboard.',
    ],
    screenshots: ['/games/bottle-blast/shot-1.png', '/games/bottle-blast/shot-2.png'],
    videos: ['/games/bottle-blast/clip-1.mp4'],
    rules: [
      'Throw stones to smash bottles — clear every bottle on the shelf to finish the level.',
      'You have a limited number of stones per level, so make every throw count.',
      'Some bottles are tougher and need more than one hit.',
      'Combos multiply your score when bottles blast in quick succession.',
      'In endless mode, bottles keep coming — survive as long as you can.',
    ],
    modes: [
      'Solo Adventure — clear level after level of stacked bottles.',
      'Endless — bottles keep coming, chase your best score.',
      'Pass & Play — friends share one device and take turns throwing.',
      'Online Room — create a room, share the code or invite link, and friends join from their own devices. Empty seats are filled with bots, and everyone can react with emotes.',
    ],
    tips: [
      'Aim for the base of a stack — one good hit can bring the whole tower down.',
      'Save your hardest throws for the tough bottles.',
      'Blast bottles in quick succession to build a combo multiplier.',
      'Watch the arc: a high lob drops straight down onto bottles hiding behind cover.',
    ],
    faqs: [
      { q: 'How do you play Bottle Blast?', a: 'Aim and throw stones at stacked bottles. Smash every bottle to clear the level. You have limited stones per level, so aim carefully.' },
      { q: 'What modes are in Bottle Blast?', a: 'Solo Adventure levels, Endless mode, Pass & Play on one device, and Online Rooms with friends.' },
      { q: 'Can I play Bottle Blast online with friends?', a: 'Yes. Pick Online Room, tap Create room, and share the invite link or 6-letter code. Friends join from their own phones or computers — no download or sign-up. The host phone runs the room, so it needs to stay online with the game open.' },
      { q: 'Is Bottle Blast on Arqadex free?', a: 'Yes — completely free, no download, no account and no sign-up. Open the page in any browser on your phone or computer and play.' },
    ],
  },
  jhatka: {
    description:
      'JHATKA is a Chatpata reaction duel for couples — and anyone with fast fingers. Stare at the screen. The moment it turns green, slam your side. Too early and you get the jhatka; too slow and you lose the round. Best of 3 rounds on one phone, first to 2 wins. Play together on the same phone, or practice solo against the bot.',
    howTo: [
      'Both players hold their side of the phone.',
      'Wait for the screen to turn green.',
      'The instant it turns green, tap your side.',
      'Too early is a false start and loses the round. First to 2 round wins takes the match.',
    ],
    screenshots: ['/games/jhatka/shot-1.png', '/games/jhatka/shot-2.png'],
  },
  'tap-dhamaka': {
    description:
      'TAP DHAMAKA is a Chatpata tap race for couples. Ten seconds. Two thumbs. Whoever taps more wins the round. Best of 3 rounds on one phone, first to 2 wins — pure speed, no skill needed, just ungliyaan on fire. Play together on the same phone, or practice solo against the bot.',
    howTo: [
      'Both players hold their side of the phone.',
      'When the timer starts, tap your side as fast as you can.',
      'You have 10 seconds. Most taps wins the round.',
      'Best of 3 rounds — first to 2 round wins takes the match.',
    ],
    screenshots: ['/games/tap-dhamaka/shot-1.png', '/games/tap-dhamaka/shot-2.png'],
  },
  'hawa-hockey': {
    description:
      'HAWA HOCKEY is Chatpata air hockey for couples. The puck floats on air, the paddle is in your hand — drag it, block, and smash the puck into your partner\'s goal. First to 3 goals wins, with a 60-second cap. One phone, two players, zero mercy. Or practice solo against the bot.',
    howTo: [
      'Each player drags their paddle with a finger.',
      'Push the puck into your opponent\'s goal to score.',
      'First to 3 goals wins the match.',
      'If nobody reaches 3 in 60 seconds, most goals wins.',
    ],
    screenshots: ['/games/hawa-hockey/shot-1.png', '/games/hawa-hockey/shot-2.png'],
  },
  yaaddasht: {
    description:
      'YAADDASHT is a Chatpata memory duel for couples. Flip two cards. Find the pair. Remember where everything is — because your partner is watching the same board. 8 pairs on one phone, most pairs wins. A quiet game with loud consequences. Play together, or practice solo against the bot.',
    howTo: [
      'Take turns flipping two cards.',
      'If they match, you keep the pair and go again.',
      'If they don\'t, remember where they were — the cards flip back.',
      'Most pairs at the end wins the match.',
    ],
    screenshots: ['/games/yaaddasht/shot-1.png', '/games/yaaddasht/shot-2.png'],
  },
  'pehchan-kaun': {
    description:
      'PEHCHAN KAUN is the Chatpata know-me quiz for couples. How well does your partner really know you? Answer questions about yourself, then your partner guesses your answer — 6 rounds, most correct guesses wins. It is the real test of pyaar, on one phone. No downloads, no accounts.',
    howTo: [
      'One player answers a question about themselves — secretly.',
      'The partner guesses what they answered.',
      'Correct guess scores a point.',
      '6 rounds. Most correct guesses wins.',
    ],
    screenshots: ['/games/pehchan-kaun/shot-1.png', '/games/pehchan-kaun/shot-2.png'],
  },
  'neon-duel': {
    description:
      'NEON DUEL is Arqadex\'s first real multiplayer game. Create a room, share the link, and duel your friends, your group — or your partner — in a fastest-finger reaction battle. No downloads, no accounts, peer-to-peer. Up to 6 players in a group, or a 1v1 couples duel. Fastest finger wins.',
    howTo: [
      'Create a room and share the link with your friends.',
      'Everyone joins the room from their own phone.',
      'Wait for the signal, then tap as fast as you can.',
      'Fastest finger wins the round. Play again to settle it.',
    ],
    screenshots: ['/games/neon-duel/shot-1.png', '/games/neon-duel/shot-2.png'],
  },
  'neon-outlaw': {
    description:
      'NEON OUTLAW is Arqadex\'s first open-city game. You are KAI, a street racer new to Neon City. Do the Fixer\'s jobs, win street races against rival crews, and survive the heat. Walk neon streets, jack sports cars and vans, explore the beach, docks and park, and play the full story chain — a GTA-style sandbox in your browser, no downloads.',
    howTo: [
      'Walk the neon streets with WASD or the on-screen joystick.',
      'Talk to the Fixer to take jobs.',
      'Jack a car and race rival crews — win to earn cash and respect.',
      'Watch out for the heat. Finish the story chain to become the Outlaw.',
    ],
    screenshots: ['/games/neon-outlaw/shot-1.png', '/games/neon-outlaw/shot-2.png'],
  },
  'protocol-zero': {
    description:
      'PROTOCOL ZERO is a high-pressure human response experiment. Escalating neural simulations test your reflex, tolerance, decision patterns and psychological endurance. How far can you go before the protocol breaks you?',
    howTo: [
      'Follow the on-screen prompts as fast as you can.',
      'Each round gets faster and harder.',
      'One wrong move costs you. Survive as many rounds as you can.',
    ],
    screenshots: ['/games/protocol-zero/shot-1.png', '/games/protocol-zero/shot-2.png'],
  },
  'baldys-escape': {
    description:
      'BALDYS ESCAPE is a fast glitch runner. Navigate corrupted digital landscapes where reality is fragmented and speed is everything. Jump, dodge, and outrun the corruption.',
    howTo: [
      'Run automatically — you control the jump.',
      'Tap or press Space to jump over gaps and glitches.',
      'Time your jumps. One fall ends the run.',
    ],
    screenshots: ['/games/baldys-escape/shot-1.png', '/games/baldys-escape/shot-2.png'],
  },
  'merge-ball': {
    description:
      'MERGE BALL is a physics-driven chaotic merge experience with neon arcade aesthetics. Drop, collide, and evolve unstable quantum spheres. Merge the small ones, grow the big ones, and don\'t let the board fill up.',
    howTo: [
      'Drop balls from the top of the board.',
      'When two identical balls touch, they merge into a bigger one.',
      'Bigger merges score more. Keep the board from overflowing.',
    ],
    screenshots: ['/games/merge-ball/shot-1.png', '/games/merge-ball/shot-2.png'],
  },
  'quantum-drift': {
    description:
      'QUANTUM DRIFT is a physics racer through superposition states. Pilot your craft through a track that exists in multiple paths at once — until observed. Bend the track, drift the corners, and finish first.',
    howTo: [
      'Steer with the arrow keys or on-screen controls.',
      'Drift through corners to keep your speed.',
      'The track shifts as you race — stay on the path.',
    ],
    screenshots: ['/games/quantum-drift/shot-1.png', '/games/quantum-drift/shot-2.png'],
  },
  'signal-collapse': {
    description:
      'SIGNAL COLLAPSE is a puzzle race through collapsing neon infrastructure. Trace corrupted signals before the entire network fails. Every second counts.',
    howTo: [
      'Trace the signal path through the network.',
      'Reconnect the broken links before the collapse spreads.',
      'Finish before the timer runs out.',
    ],
    screenshots: ['/games/signal-collapse/shot-1.png', '/games/signal-collapse/shot-2.png'],
  },
  'vi-battle': {
    description:
      'VI-BATTLE is a voice-controlled neural combat simulator. Your voice is the weapon — phonetic commands directly control real-time cybernetic warfare. Shout to fight.',
    howTo: [
      'Allow microphone access when asked.',
      'Speak the commands shown on screen to attack and defend.',
      'Louder and clearer commands hit harder.',
    ],
    screenshots: ['/games/vi-battle/shot-1.png', '/games/vi-battle/shot-2.png'],
  },
  'multiplayer-psych': {
    description:
      'MULTIPLAYER PSYCH turns social dynamics into game loops. Collective behaviour shapes emergent narratives — the people are the mechanic.',
    howTo: [
      'Join a session with your group.',
      'Follow the prompts and make your choices.',
      'Watch how the group\'s behaviour shapes the story.',
    ],
    screenshots: ['/games/multiplayer-psych/shot-1.png', '/games/multiplayer-psych/shot-2.png'],
  },
  'reflex-test': {
    description:
      'REFLEX TEST is the arcade\'s own built-in reaction test. Wait for the flash, strike as fast as you can, and beat your best time. No install, no account.',
    howTo: [
      'Wait for the screen to flash.',
      'Tap the instant it changes.',
      'Your reaction time is scored. Beat your best.',
    ],
    screenshots: ['/games/reflex-test/shot-1.png', '/games/reflex-test/shot-2.png'],
  },
  'aim-trainer': {
    description:
      'AIM TRAINER is thirty seconds of pure aim. Endless targets, one timer. Click fast, miss nothing, and chase a score the cabinet remembers.',
    howTo: [
      'Targets appear at random. Click them as fast as you can.',
      'You have 30 seconds. Each hit scores.',
      'Misses cost you. Chase the high score.',
    ],
    screenshots: ['/games/aim-trainer/shot-1.png', '/games/aim-trainer/shot-2.png'],
  },
}

export function gameDetail(g: Game): GameDetail {
  const d = GAME_DETAILS[g.id] ?? {}
  return {
    description: d.description ?? g.tagline,
    howTo: d.howTo ?? DETAIL_DEFAULTS.howTo,
    screenshots: d.screenshots ?? [],
    videos: d.videos ?? [],
    rules: d.rules,
    modes: d.modes,
    tips: d.tips,
    faqs: d.faqs,
  }
}

export function pickRandomGame(excludeId?: string): Game {
  const pool = LIVE_GAMES.filter((g) => g.id !== excludeId)
  return pool[Math.floor(Math.random() * pool.length)]
}

/**
 * Today's Pick — deterministic, so everyone sees the same game on the
 * same day and it changes at midnight (local date, YYYY-MM-DD).
 */
export function pickOfDay(date = new Date()): Game {
  const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  let hash = 0
  for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) >>> 0
  return LIVE_GAMES[hash % LIVE_GAMES.length]
}

