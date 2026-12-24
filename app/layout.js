import localFont from 'next/font/local';
import Footer from './components/Footer';
import Header from './components/Header';
import YandexMetrika from './components/YandexMetrika';
import CookieConsent from './components/CookieConsent';
import './globals.css';

const manrope = localFont({
  src: [
    {
      path: './fonts/manrope/manrope-light.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: './fonts/manrope/manrope-regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/manrope/manrope-medium.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: './fonts/manrope/manrope-semibold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: './fonts/manrope/manrope-bold.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: './fonts/manrope/manrope-extrabold.woff2',
      weight: '800',
      style: 'normal',
    },
  ],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata = {
  title: 'Клиника Великмед',
  description: 'Официальный сайт клиники Великмед',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={manrope.variable}>
      <head>
        <meta name="yandex-verification" content="b185e265bc9ff40c" />
      </head>
      <body className="bg-cream text-graphite font-sans">
        <Header />
        {children}
        <YandexMetrika />
        <CookieConsent />
        <Footer />
      </body>
    </html>
  );
}
