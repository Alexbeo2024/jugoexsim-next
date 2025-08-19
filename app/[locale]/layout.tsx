
import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl';
import { notFound } from 'next/navigation';
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'JUGOEXSIM — Toll Payment Services in Serbia',
  description: 'Official ENP distributor & payment solutions integrator in Serbia. Contactless toll payments and EURO 6 guidance.',
  openGraph: {
    title: 'JUGOEXSIM — Toll Payment Services in Serbia',
    description: 'Contactless toll payments and EURO 6 guidance.',
    url: 'https://example.com',
    siteName: 'JUGOEXSIM',
    images: [{ url: '/og-cover.png', width: 1200, height: 630 }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' }
}

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'sr' }];
}

async function getMessages(locale: string) {
  try{
    return (await import(`../../messages/${locale}.json`)).default
  }catch(e){
    notFound();
  }
}

export default async function RootLayout({children, params:{locale}}:{children:React.ReactNode, params:{locale:string}}){
  const messages = await getMessages(locale);
  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
