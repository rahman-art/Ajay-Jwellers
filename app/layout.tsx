import StoreProvider from '@/components/StoreProvider';
import Preloader from '@/components/Preloader';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';
import './boutique.css';
import './luxe.css';

export const metadata = {
  metadataBase: new URL('https://ajayjewellers.example'),
  title: { default: 'Ajay Jewellers | Your Jewellery Store', template: '%s | Ajay Jewellers' },
  description: 'Little luxuries. Lasting feelings. Explore a curated jewellery collection and a complete demo shopping experience.',
  keywords: ['Ajay Jewellers', 'Jewellery', 'Pakistan Jewellery Store', 'Affordable Jewellery'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ToastContainer position="top-center" />
        <Preloader />
        <StoreProvider>
          <Header />

          {children}
          

          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
