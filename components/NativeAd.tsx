import Script from 'next/script'

/**
 * Adsterra Native Banner. The script fills the container div by ID, so
 * the two must stay paired and there can be only ONE native slot per
 * page (a second would duplicate the container ID). A minimum height is
 * reserved so the page doesn't jump when the creative renders.
 */
export default function NativeAd({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center ${className}`} aria-label="Advertisement">
      <span
        className="text-[10px] tracking-[0.25em] mb-1.5"
        style={{ color: 'var(--muted)', fontFamily: 'var(--font-orbitron)' }}
      >
        ADVERTISEMENT
      </span>
      <div
        className="w-full max-w-3xl rounded-lg overflow-hidden"
        style={{
          minHeight: 120,
          border: '1px solid var(--border)',
          background: 'var(--panel)',
        }}
      >
        <div id="container-7927c764e6ea29df75f0c6934de246bf" />
      </div>
      {/* Original snippet also carries fetchpriority="high"; next/script's
          types reject that prop and it is only a loading hint, so it is
          omitted — async + afterInteractive already loads it early. */}
      <Script
        id="adsterra-native"
        async
        data-cfasync="false"
        src="https://bauval.org/21/7927c764e6ea29df75f0c6934de246bf"
        strategy="afterInteractive"
      />
    </div>
  )
}
