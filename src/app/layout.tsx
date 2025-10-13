import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { Github } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Nazm-e-Tasveer',
  description: 'Generate sayari from your images',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,200..900;1,7..72,200..900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body min-h-screen bg-background antialiased">
        <div className="relative flex min-h-dvh flex-col">
          <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
              <div className="container flex h-16 items-center">
                  <a className="mr-6 flex items-center space-x-2" href="/">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-primary"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"></path><path d="m16 16-4-4"></path><path d="m22 2-2.5 2.5"></path><path d="M14 4 12 6"></path><path d="m6 8 2-2"></path><path d="m5 10.5 5.5-5.5"></path><path d="M19.5 19.5 14 14"></path></svg>
                      <span className="font-bold font-headline text-lg">Nazm-e-Tasveer</span>
                  </a>
                  <nav className="flex items-center gap-4 text-sm ml-auto">
                    <a
                      href="https://github.com/your-username/Nazm-e-Tasveer"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground/60 transition-colors hover:text-foreground"
                    >
                      <Github className="h-5 w-5" />
                    </a>
                  </nav>
              </div>
          </header>
          <main className="flex-1">{children}</main>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
