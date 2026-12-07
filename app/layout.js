import './globals.css';

const title = 'Rahul Teja - Software Engineer';
const description = 'Rahul Teja builds backends and AI applications with Java, Python and TypeScript. Projects, experience, skills and certifications.';

export const metadata = {
  metadataBase: new URL('https://www.nrahulteja.me'),
  title,
  description,
  openGraph: { title, description, url: 'https://www.nrahulteja.me', siteName: 'Rahul Teja', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
  icons: { icon: [{ url: '/favicon.svg?v=2', type: 'image/svg+xml' }, { url: '/favicon-32x32.png?v=2', sizes: '32x32' }], shortcut: '/favicon.ico?v=2', apple: '/apple-touch-icon.png?v=2' },
};

export const viewport = { themeColor: '#0e0e0e' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/suisseintl-book.d496da6e.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
