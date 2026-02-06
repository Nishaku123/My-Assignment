import './globals.css';
import type { Metadata } from 'next';
import { Playfair_Display, Lora } from 'next/font/google';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair'
});

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora'
});

export const metadata: Metadata = {
  title: 'Dr. Maya Reynolds, PsyD | Therapy for Anxiety & Trauma in Santa Monica',
  description: 'Licensed clinical psychologist in Santa Monica, CA offering evidence-based therapy for anxiety, trauma, burnout, and stress. Telehealth and in-person sessions available.',
  keywords: 'therapy Santa Monica, anxiety therapist, trauma therapy, therapist CA, EMDR, CBT, clinical psychologist',
  openGraph: {
    title: 'Dr. Maya Reynolds, PsyD | Therapy in Santa Monica',
    description: 'Compassionate therapy for anxiety, trauma, and burnout. Dr. Maya Reynolds combines evidence-based methods with a warm, collaborative approach.',
    images: [
      {
        url: 'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [
      {
        url: 'https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${lora.variable}`}>{children}</body>
    </html>
  );
}
