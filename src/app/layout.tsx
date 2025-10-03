import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import {
  Sidebar,
  SidebarContent,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';
import { MainSidebar } from '@/components/layout/main-sidebar';
import { Header } from '@/components/layout/header';
import { Inter, Source_Code_Pro } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { AuthWrapper } from '@/components/layout/auth-wrapper';
import { Assistant } from '@/components/ai/assistant';

export const metadata: Metadata = {
  title: 'DevShare',
  description: 'A social network for developers to share video demos and code.',
};

const fontSans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const sourceCodePro = Source_Code_Pro({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-code',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body
        className={cn(
          'min-h-screen bg-background font-sans antialiased',
          fontSans.variable,
          sourceCodePro.variable
        )}
      >
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
          <AuthWrapper>
            <SidebarProvider>
              <Sidebar>
                <SidebarContent>
                  <MainSidebar />
                </SidebarContent>
              </Sidebar>
              <SidebarInset>
                <Header />
                <div className="p-4 sm:p-6 lg:p-8">{children}</div>
              </SidebarInset>
            </SidebarProvider>
          </AuthWrapper>
          <Assistant />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
