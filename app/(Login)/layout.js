import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { ThemeProvider } from "@/lib/context/theme-provider"
import { ThemesProvider } from "@/lib/context/Theme";
import LangProvider from "@/lib/context/lang-provider";
import Loader from "@/lib/context/Loader";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Login",
  description: "Login page for the application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
      
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem >
        <LangProvider>
          <ThemesProvider>
          <Loader>
              <main className="w-full bg-white dark:bg-[#333333]">
                    <div className="h-[calc(100% - 63px)] mt-15.75 overflow-x-auto">
                     {children}
                    </div>
              </main>
          </Loader>
        </ThemesProvider>
        </LangProvider>
      </ThemeProvider>
      </body>
    </html>
  );
}
