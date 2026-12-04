import '@fontsource/cormorant-garamond/300.css';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/300-italic.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/jost/300.css';
import '@fontsource/jost/400.css';
import '@fontsource/pinyon-script/400.css';
import './globals.css';

export const metadata = {
  title: 'The Casa Elan — Architecture & Interiors by Dimple Pandit',
  description: 'The Casa Elan — architecture and interior design by Dimple Pandit, Pune. Residential, commercial and interior work.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#efe7da',
  colorScheme: 'light',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
