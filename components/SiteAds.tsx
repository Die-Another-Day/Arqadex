'use client'

import Script from 'next/script'
import { usePathname } from 'next/navigation'

/**
 * Site-wide Adsterra Popunder + Social Bar, loaded once from the root
 * layout. These are site-chrome scripts only — they never run inside
 * the game iframes. Skipped on /submit/ so developers filling the form
 * are never interrupted; every other page loads them.
 */
export default function SiteAds() {
  const pathname = usePathname()
  if (pathname && pathname.startsWith('/submit')) return null
  return (
    <>
      <Script
        id="adsterra-popunder"
        data-cfasync="false"
        src="https://abscloud.org/1/707cc3f738dcf41b587e89903d741318"
        strategy="afterInteractive"
      />
      <Script
        id="adsterra-social-bar"
        data-cfasync="false"
        src="https://bauval.org/14/5977eaef4093244ae6bcd4c9800bc979"
        strategy="afterInteractive"
      />
    </>
  )
}
