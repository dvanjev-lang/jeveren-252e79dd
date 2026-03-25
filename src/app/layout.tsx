import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://jeveren-252e79dd.vercel.app'),
  title: {
    default: 'ModelScan — Find AI Models That Run on Your Hardware',
    template: '%s | ModelScan',
  },
  description:
    'Scan your hardware specs, query the Hugging Face model database, and instantly discover which AI models run on your GPU or CPU — with VRAM estimates and benchmark scores.',
  keywords: [
    'AI model compatibility',
    'GPU VRAM checker',
    'Hugging Face models',
    'local LLM',
    'machine learning',
    'hardware benchmark',
    'model runner',
    'CLI tool',
    'AI engineer',
    'GPU memory',
    'GGUF',
    'quantization',
  ],
  authors: [{ name: 'ModelScan' }],
  creator: 'ModelScan',
  publisher: 'ModelScan',
  category: 'Developer Tools',
  applicationName: 'ModelScan',
  generator: 'Next.js',
  referrer: 'origin-when-cross-origin',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://jeveren-252e79dd.vercel.app',
    siteName: 'ModelScan',
    title: 'ModelScan — Find AI Models That Run on Your Hardware',
    description:
      'Scan your hardware specs, query the Hugging Face model database, and instantly discover which AI models run on your GPU or CPU — with VRAM estimates and benchmark scores.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'ModelScan — AI Model Hardware Compatibility Checker',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ModelScan — Find AI Models That Run on Your Hardware',
    description:
      'Instantly discover which Hugging Face models fit your GPU or CPU with VRAM estimates and benchmark scores.',
    images: ['/og-image.png'],
    creator: '@modelscan',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  manifest: '/site.webmanifest',
  alternates: {
    canonical: 'https://jeveren-252e79dd.vercel.app',
  },
  other: {
    'msapplication-TileColor': '#14b8a6',
    'theme-color': '#0f172a',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f0fdf9' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  colorScheme: 'dark light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://huggingface.co" />
        <link rel="dns-prefetch" href="https://huggingface.co" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const stored = localStorage.getItem('theme');
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                const theme = stored || (prefersDark ? 'dark' : 'light');
                document.documentElement.classList.toggle('dark', theme === 'dark');
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body
        className={`
          ${inter.className}
          min-h-screen bg-slate-950 text-slate-100
          antialiased font-sans
          selection:bg-teal-500/30 selection:text-teal-200
        `}
      >
        <div className="relative flex min-h-screen flex-col">
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
          >
            <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-teal-500/5 blur-3xl" />
            <div className="absolute top-1/2 -left-60 h-[500px] w-[500px] rounded-full bg-cyan-500/5 blur-3xl" />
            <div className="absolute -bottom-40 right-1/3 h-[400px] w-[400px] rounded-full bg-teal-600/5 blur-3xl" />
          </div>
          <div className="relative z-10 flex flex-1 flex-col">
            {children}
          </div>
        </div>
      </body>
    </html>
  )
}