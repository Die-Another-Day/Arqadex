import type { Metadata, Viewport } from 'next'
import './globals.css'
import SiteAds from '@/components/SiteAds'

// v2.7 fullscreen shell: let game pages extend under the phone
// notch / status bar so the frame is truly edge to edge.
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}
import { GAMES } from '@/lib/games'

/** Structured data so search engines understand the site: a WebSite plus
 *  every live game as a VideoGame in an ItemList. Built from lib/games.ts,
 *  the same source of truth as the arcade grid, so it can never go stale. */
const SITE_URL = 'https://arqadex.site'
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'ARQADEX',
      url: `${SITE_URL}/`,
      description:
        'Play free online games instantly in your browser — UNO, Ludo, Snake and Ladders, Terra Claim, Neon Duel and more. Solo vs bots or multiplayer rooms with friends. No downloads, no installs.',
      inLanguage: 'en',
    },
    {
      '@type': 'ItemList',
      name: 'ARQADEX Games',
      itemListElement: GAMES.filter((g) => g.status === 'LIVE' && g.url).map((g, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'VideoGame',
          name: g.title,
          url: `${SITE_URL}${g.url!.replace(/\/$/, '')}/`,
          description: g.tagline,
          genre: g.tags,
          applicationCategory: 'Game',
          operatingSystem: 'Web browser',
        },
      })),
    },
  ],
}

export const metadata: Metadata = {
  title: 'ARQADEX — Play Online Games Instantly, No Downloads',
  description: 'Play free online games instantly — UNO, Ludo, Snake and Ladders, Terra Claim and more. Solo vs bots or multiplayer rooms with friends. No downloads, no sign-ups.',
  keywords: ['arqadex', 'online games', 'play games online free', 'free online games', 'play uno online', 'play ludo online', 'snake and ladders online', 'play instantly', 'no download games', 'browser games', 'web games', 'multiplayer games online', 'multiplayer games', 'indie games', 'html5 games', 'neon duel', 'couples games', 'group games', 'two player games', 'jhatka', 'tap dhamaka', 'hawa hockey', 'yaaddasht', 'pehchan kaun', 'chatpata games', 'couple games online'],
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: `${SITE_URL}/` },
  authors: [{ name: 'Arqadex' }],
  creator: 'Arqadex',
  publisher: 'Arqadex',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: {
    title: 'ARQADEX — Play Online Games Instantly, No Downloads',
    description: 'Play free online games in seconds in your browser — UNO, Ludo, Snake and Ladders, Terra Claim and more. Live multiplayer rooms, solo games, and an open door for developers.',
    url: 'https://arqadex.site',
    siteName: 'ARQADEX',
    type: 'website',
    images: [{ url: '/og-image.png', width: 2144, height: 1120, alt: 'NEON DUEL on ARQADEX — No downloads. Just play.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ARQADEX — Play Online Games Instantly, No Downloads',
    description: 'Play free online games in seconds in your browser — UNO, Ludo, Snake and Ladders, Terra Claim and more. Live multiplayer rooms, solo games, and an open door for developers.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🕹️</text></svg>",
  },
  // The manifest lives in metadata (not a raw <link> in <head>) so a
  // game detail page can override it with that game's own manifest —
  // installing from a detail page puts THAT game on the home screen.
  manifest: '/manifest.json',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="ARQADEX" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="theme-color" content="#fafaf8" />
        <link rel="apple-touch-icon" href="/icons/icon-180.png" />


        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Orbitron:wght@400;500;600;700;800;900&family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Press+Start+2P&display=swap"
          rel="stylesheet"
        />
        <style>{`
          :root {
            --font-syne: 'Syne', sans-serif;
            --font-orbitron: 'Orbitron', monospace;
            --font-space-mono: 'Space Mono', monospace;
            --font-pixel: 'Press Start 2P', monospace;
          }
        `}</style>
        {/* Set the saved theme before first paint so the page never flashes the wrong look. */}
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            var t = localStorage.getItem('arqadex:theme');
            var parsed = null;
            try { parsed = JSON.parse(t); } catch (e) { parsed = null; }
            var ok = ['neon', 'synthwave', 'matrix', 'daylight'].indexOf(parsed) >= 0;
            document.documentElement.dataset.theme = ok ? parsed : 'daylight';
          } catch (e) {
            document.documentElement.dataset.theme = 'daylight';
          }
        `}} />

        <script dangerouslySetInnerHTML={{ __html: `
          if ('serviceWorker' in navigator) {
            window.addEventListener('load', function() {
              navigator.serviceWorker.register('/service-worker.js').catch(function(){});
            });
          }
          window.__installPrompt = null;
          window.addEventListener('beforeinstallprompt', function(e) {
            e.preventDefault();
            window.__installPrompt = e;
            var btn = document.getElementById('arqadex-install-btn');
            if (btn) btn.style.display = 'flex';
          });
          window.addEventListener('appinstalled', function() {
            var btn = document.getElementById('arqadex-install-btn');
            if (btn) btn.style.display = 'none';
          });
        `}} />

      </head>
      <body className="antialiased" style={{ background: 'var(--bg)', color: 'var(--text)' }} suppressHydrationWarning>
        {children}
        {/* Adsterra popunder + social bar, site-wide (skipped on /submit/). */}
        <SiteAds />
      </body>
    </html>
  )
}
