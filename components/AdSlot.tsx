/**
 * Adsterra iframe banner slots (728x90 leaderboard, 300x250 rectangle).
 *
 * Each banner runs inside its own iframe via srcDoc: the Adsterra snippet
 * sets a global `atOptions` before loading its invoke script, so two
 * banners on one page would overwrite each other's options if they shared
 * the page. The srcDoc iframe isolates each banner's globals completely.
 *
 * The 728x90 leaderboard is hidden below 760px viewport width so it can
 * never force horizontal scrolling on phones; the 300x250 fits a 390px
 * screen. Slot height is reserved up front so the layout never jumps
 * when (or if) a creative fills.
 */

const BANNERS = {
  '728x90': { key: '137aba2bd8727e83e8c86794a5f70970', width: 728, height: 90 },
  '300x250': { key: '018d6ef79478d9abcac6ae6e38c46b52', width: 300, height: 250 },
} as const

export type AdSlotSize = keyof typeof BANNERS

function AdLabel() {
  return (
    <span
      className="text-[10px] tracking-[0.25em] mb-1.5"
      style={{ color: 'var(--muted)', fontFamily: 'var(--font-orbitron)' }}
    >
      ADVERTISEMENT
    </span>
  )
}

export default function AdSlot({
  size,
  className = '',
}: {
  size: AdSlotSize
  className?: string
}) {
  const { key, width, height } = BANNERS[size]
  const srcDoc =
    `<!doctype html><html><head><meta charset="utf-8">` +
    `<style>html,body{margin:0;padding:0;overflow:hidden;background:transparent}</style></head><body>` +
    `<script>atOptions={'key':'${key}','format':'iframe','height':${height},'width':${width},'params':{}};</script>` +
    `<script data-cfasync="false" src="https://bauval.org/22/${key}"></script>` +
    `</body></html>`
  // Leaderboard only exists where it fits; rectangle shows everywhere.
  const visibility = size === '728x90' ? 'hidden min-[760px]:flex' : 'flex'
  return (
    <div className={`${visibility} flex-col items-center ${className}`} aria-label="Advertisement">
      <AdLabel />
      <div
        className="rounded-lg overflow-hidden"
        style={{
          width,
          height,
          maxWidth: '100%',
          border: '1px solid var(--border)',
          background: 'var(--panel)',
        }}
      >
        <iframe
          title="Advertisement"
          srcDoc={srcDoc}
          width={width}
          height={height}
          scrolling="no"
          style={{ border: 0, display: 'block', maxWidth: '100%' }}
        />
      </div>
    </div>
  )
}

/**
 * The one honest placement for the Adsterra Direct Link: a clearly
 * labeled sponsored card. Never auto-redirects, never disguised as
 * site navigation — the visitor chooses to click it.
 */
export function SponsoredCard({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center ${className}`} aria-label="Sponsored link">
      <AdLabel />
      <a
        href="https://araplhn.org/4/b55a11dc1f633e2094a01205a4a8afbd"
        target="_blank"
        rel="nofollow sponsored noopener"
        className="block w-full max-w-xl rounded-xl px-6 py-5 text-center transition-transform hover:scale-[1.01]"
        style={{ background: 'var(--panel)', border: '1px solid var(--border)' }}
      >
        <span
          className="text-[10px] font-bold tracking-[0.25em]"
          style={{ color: 'var(--accent)', fontFamily: 'var(--font-orbitron)' }}
        >
          SPONSORED
        </span>
        <span className="block mt-1.5 font-bold" style={{ color: 'var(--text)' }}>
          Check out today&apos;s featured offer →
        </span>
        <span className="block mt-1 text-xs" style={{ color: 'var(--muted)' }}>
          Ads keep Arqadex free — no downloads, no sign-ups.
        </span>
      </a>
    </div>
  )
}
