import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import GameShell from '@/components/GameShell'
import AdSlot from '@/components/AdSlot'
import NativeAd from '@/components/NativeAd'
import { GAMES, gameDetail, videoGameJsonLd } from '@/lib/games'

/** Per-game metadata so each play page can rank on its own keyword title
 *  ("Play UNO Online Free") instead of every game sharing the generic
 *  homepage title. Canonical uses the trailing-slash URL the static
 *  export actually serves. */
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const game = GAMES.find((g) => g.id === slug)
  const staticGame = STATIC_GAMES[slug]
  const title = game?.seoTitle
    ?? (game
      ? `Play ${game.title} Online Free — Arqadex`
      : staticGame
        ? `${staticGame.title} — Play Instantly on ARQADEX`
        : 'ARQADEX — Play Online Games Instantly, No Downloads')
  const description =
    game?.seoDescription ??
    game?.tagline ??
    'Play free online games instantly in your browser — no downloads, no installs. Duel friends in live rooms or play solo on Arqadex.'
  const url = `https://arqadex.site/play/${slug}/`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: 'ARQADEX', type: 'website' },
    twitter: { card: 'summary', title, description },
  }
}

/** Static builds that used to open bare, now play inside the themed shell. */
const STATIC_GAMES: Record<string, { title: string; src: string }> = {
  'protocol-zero': { title: 'PROTOCOL ZERO', src: '/protocol-zero/' },
  'baldys-escape': { title: 'BALDYS ESCAPE', src: '/baldys-escape/' },
  'merge-ball': { title: 'MERGE BALL', src: '/merge-ball/' },
  'quantum-drift': { title: 'QUANTUM DRIFT', src: '/quantum-drift/' },
  'neon-duel': { title: 'NEON DUEL', src: '/neon-duel/' },
  'neon-outlaw': { title: 'NEON OUTLAW', src: '/neon-outlaw/' },
  'jhatka': { title: 'JHATKA', src: '/jhatka/' },
  'tap-dhamaka': { title: 'TAP DHAMAKA', src: '/tap-dhamaka/' },
  'hawa-hockey': { title: 'HAWA HOCKEY', src: '/hawa-hockey/' },
  'yaaddasht': { title: 'YAADDASHT', src: '/yaaddasht/' },
  'pehchan-kaun': { title: 'PEHCHAN KAUN', src: '/pehchan-kaun/' },
  'bus-yatra': { title: 'BUS YATRA', src: '/bus-yatra/' },
  'uno': { title: 'UNO', src: '/uno/' },
  'terra-claim': { title: 'TERRA CLAIM', src: '/terra-claim/' },
  'ludo': { title: 'LUDO', src: '/ludo/' },
  'snake-and-ladders': { title: 'SNAKE AND LADDERS', src: '/snake-and-ladders/' },
  'draw-guess': { title: 'DRAW & GUESS', src: '/draw-guess/' },
  'bomb-arena': { title: 'BOMB ARENA', src: '/bomb-arena/' },
  'bluff-master': { title: 'BLUFF MASTER', src: '/bluff-master/' },
  'mini-mayhem': { title: 'MINI MAYHEM', src: '/mini-mayhem/' },
  'quiz-royale': { title: 'QUIZ ROYALE', src: '/quiz-royale/' },
  'word-clash': { title: 'WORD CLASH', src: '/word-clash/' },
  'reflex-rush': { title: 'REFLEX RUSH', src: '/reflex-rush/' },
  'chess-blitz': { title: 'CHESS BLITZ', src: '/chess-blitz/' },
  'connect-4-battle': { title: 'CONNECT 4 BATTLE', src: '/connect-4-battle/' },
  'sea-battle': { title: 'SEA BATTLE', src: '/sea-battle/' },
  'ultimate-tic-tac-toe': { title: 'ULTIMATE TIC TAC TOE', src: '/ultimate-tic-tac-toe/' },
  'neon-drift-battle': { title: 'NEON DRIFT BATTLE', src: '/neon-drift-battle/' },
  'snake-royale': { title: 'SNAKE ROYALE', src: '/snake-royale/' },
  'tank-wars': { title: 'TANK WARS', src: '/tank-wars/' },
  'bottle-blast': { title: 'BOTTLE BLAST', src: '/bottle-blast/' },
}

export function generateStaticParams() {
  return Object.keys(STATIC_GAMES).map((slug) => ({ slug }))
}

export default async function PlayPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const game = STATIC_GAMES[slug]
  if (!game) notFound()
  // Crawlable text below the game frame: the game itself lives in an
  // iframe, so without this the page has almost no indexable content.
  // Small and tasteful — the frame above is a full viewport tall, so
  // players only reach this by scrolling. It never touches the shell
  // header tints (those live inside GameShell).
  const meta = GAMES.find((g) => g.id === slug)
  const detail = meta ? gameDetail(meta) : null
  const h3 = "text-sm font-bold tracking-widest mb-2"
  const h3Style = { color: 'var(--accent)', fontFamily: 'var(--font-orbitron)' } as const
  return (
    <>
      {meta && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoGameJsonLd(meta)) }}
        />
      )}
      <GameShell gameId={slug} title={game.title} src={game.src} />
      {meta && detail && (
        <section className="px-4 py-10" style={{ background: 'var(--bg)', color: 'var(--text)' }}>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-xl font-black mb-2" style={{ fontFamily: 'var(--font-orbitron)' }}>
              Play {meta.title} Online Free on Arqadex
            </h2>
            <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--muted)' }}>
              {detail.description}
            </p>
            {/* Ads live only in this below-the-frame section — never above
                or next to the game, which keeps the full first screen. */}
            <AdSlot size="728x90" className="mb-8" />
            <h3 className={h3} style={h3Style}>
              HOW TO PLAY
            </h3>
            <ol className="space-y-1.5 mb-6">
              {detail.howTo.slice(0, 5).map((step, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
                  <span className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-black" style={{ background: 'var(--accent)', color: 'var(--on-accent)' }}>{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            {detail.rules && detail.rules.length > 0 && (
              <>
                <h3 className={h3} style={h3Style}>RULES</h3>
                <ul className="space-y-1.5 mb-6 list-disc pl-5">
                  {detail.rules.map((rule, i) => (
                    <li key={i} className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{rule}</li>
                  ))}
                </ul>
              </>
            )}
            {detail.modes && detail.modes.length > 0 && (
              <>
                <h3 className={h3} style={h3Style}>GAME MODES</h3>
                <ul className="space-y-1.5 mb-6 list-disc pl-5">
                  {detail.modes.map((mode, i) => (
                    <li key={i} className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{mode}</li>
                  ))}
                </ul>
              </>
            )}
            {detail.tips && detail.tips.length > 0 && (
              <>
                <h3 className={h3} style={h3Style}>TIPS TO WIN</h3>
                <ul className="space-y-1.5 mb-6 list-disc pl-5">
                  {detail.tips.map((tip, i) => (
                    <li key={i} className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{tip}</li>
                  ))}
                </ul>
              </>
            )}
            {detail.faqs && detail.faqs.length > 0 && (
              <>
                <h3 className={h3} style={h3Style}>FREQUENTLY ASKED QUESTIONS</h3>
                <div className="space-y-4 mb-6">
                  {detail.faqs.map((faq, i) => (
                    <div key={i}>
                      <p className="text-sm font-bold leading-relaxed" style={{ color: 'var(--text)' }}>{faq.q}</p>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{faq.a}</p>
                    </div>
                  ))}
                </div>
              </>
            )}
            <NativeAd className="mb-8" />
            <p className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
              {meta.title} is free to play online on Arqadex — no download, no sign-up, no install.
              Play solo against bots or with friends in live rooms, on any phone or computer.
              More free online games on Arqadex: UNO, Ludo, Snake and Ladders, Terra Claim, Neon Duel and Bus Yatra.{' '}
              <a href="/" style={{ color: 'var(--accent)', fontWeight: 700 }}>Browse all games →</a>
            </p>
            <AdSlot size="300x250" className="mt-8" />
          </div>
        </section>
      )}
    </>
  )
}
