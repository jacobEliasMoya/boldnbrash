import { existsSync } from 'node:fs'
import type { Metadata } from 'next'
import Script from 'next/script'
import type { ReactNode } from 'react'
import { defaultPortfolioTheme } from '@/components/atoms/portfolioTheme'
import { mobileLoaderAtlas, mobileSpriteQueries } from '@/components/atoms/spriteAssets'
import { portfolioDescription, portfolioTitle, siteUrl } from './siteMetadata'
import './styles.css'

export const metadata: Metadata = {
  metadataBase: siteUrl,
  alternates: siteUrl ? { canonical: '/' } : undefined,
  description: portfolioDescription,
  title: portfolioTitle,
  openGraph: {
    type: 'website',
    title: portfolioTitle,
    description: portfolioDescription,
    siteName: 'Jacob Moya',
    url: siteUrl,
  },
  twitter: {
    card: 'summary_large_image',
    title: portfolioTitle,
    description: portfolioDescription,
  },
  icons: { icon: '/jm-symbol.svg' },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  const candidates = [
    ['fedro/Fedro-Black.woff2', 'woff2'],
    ['fedro/Fedro-Black.woff', 'woff'],
    ['fedro/Fedro-Black.otf', 'opentype'],
    ['fedro/Fedro-Black.ttf', 'truetype'],
  ]

  if (process.env.NODE_ENV === 'development') {
    candidates.push(
      ['fedro-preview/Fedro-Black.otf', 'opentype'],
      ['fedro-preview/Fedro-Black.woff', 'woff'],
    )
  }

  const font = candidates.find(([file]) => existsSync(`public/fonts/${file}`))
  const fontSource = font ? `url('/fonts/${font[0]}') format('${font[1]}')` : null

  return (
    <html lang="en" data-theme={defaultPortfolioTheme} suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          as="image"
          fetchPriority="low"
          href={mobileLoaderAtlas.src}
          media={mobileSpriteQueries
            .map((query) => `${query} and (prefers-reduced-motion: no-preference)`)
            .join(', ')}
        />
        <script
          dangerouslySetInnerHTML={{
            // Hosting comments can introduce head whitespace that React treats as unexpected HTML.
            __html: `(() => {
              for (const node of document.head.childNodes) {
                if (node.nodeType === 3 && !node.textContent.trim()) node.remove()
              }
              const root = document.documentElement
              root.dataset.js = ''
              function applyPortfolioTheme(theme) {
                root.dataset.theme = theme === 'light' || theme === 'dark'
                  ? theme
                  : ${JSON.stringify(defaultPortfolioTheme)}
              }
              try { applyPortfolioTheme(localStorage.getItem('portfolio-theme')) } catch {}
              window.addEventListener('storage', function (event) {
                if (event.key === 'portfolio-theme' || event.key === null) {
                  applyPortfolioTheme(event.newValue)
                  window.dispatchEvent(new Event('portfolio:theme'))
                }
              })
            })()`,
          }}
        />
        {fontSource && (
          <style>{`@font-face{font-family:'Fedro';src:${fontSource};font-weight:900;font-style:normal;font-display:swap;}`}</style>
        )}
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-W2VC5HG9"
            title="Google Tag Manager"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {children}
        <Script id="gtm-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <Script
          id="gtm-container"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-W2VC5HG9"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
