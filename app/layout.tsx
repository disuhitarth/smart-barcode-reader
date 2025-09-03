import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Smart Barcode Reader',
  description: 'AI-powered barcode and QR code reader with real-time scanning',
  keywords: 'barcode, QR code, scanner, AI, camera, mobile',
  authors: [{ name: 'Smart Barcode Reader Team' }],
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Barcode Reader',
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: 'website',
    siteName: 'Smart Barcode Reader',
    title: 'Smart Barcode Reader - AI-Powered Scanning',
    description: 'Scan any barcode or QR code with AI-powered insights',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Smart Barcode Reader',
    description: 'AI-powered barcode and QR code scanning',
  },
}

export const viewport: Viewport = {
  themeColor: '#3b82f6',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} h-full bg-gray-50 dark:bg-gray-900`}>
        <div id="root" className="h-full">
          {children}
        </div>
      </body>
    </html>
  )
}