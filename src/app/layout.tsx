import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
    title: 'Oni People | Leading Headhunting & Recruitment Agency',
    description: 'Manage your job search or recruitment process through Oni People – the world-leading specialist recruitment consultancy.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>
                <Header />
                <main style={{ minHeight: 'calc(100vh - 400px)' }}>
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
