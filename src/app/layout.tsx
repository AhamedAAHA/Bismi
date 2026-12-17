import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
  adjustFontFallback: true,
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "Segoe UI", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Bismi College — Smart Campus Management",
  description:
    "Bismi College campus management system with admin, student and parent portals. Attendance, tests, fees, homework and parent communication in one secure workspace.",
  openGraph: {
    title: "Bismi College — Smart Campus Management",
    description:
      "Bismi College campus management system with admin, student and parent portals. Attendance, tests, fees, homework and parent communication in one secure workspace.",
    type: "website",
  },
  icons: ["/icon.svg"],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1B33",
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="bg-[var(--bg)] dark:bg-[#040914] light:bg-[#f8fafc]">
      <body className={`${inter.variable} ${sora.variable} font-sans`}>
        <ThemeProvider>
          <div className="app-content">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
