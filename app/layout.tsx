import type { Metadata } from 'next'
import { DM_Sans } from 'next/font/google'
import Providers from './providers'

const dmSans = DM_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sans' })

export const metadata: Metadata = {
  title: 'Call Flow Builder',
  description: 'An n8n-style visual builder for outbound call-campaign flows',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
