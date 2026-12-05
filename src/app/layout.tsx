import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Silkscreen } from "next/font/google";
import "./globals.css";

const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-silkscreen",
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hammam Muhammad Yazid | Backend & Distributed Systems Engineer",
  description:
    "Backend Engineer and Computer Science undergraduate at Universitas Gadjah Mada focused on distributed systems, peer-to-peer networking, cloud infrastructure, and reliable backend architectures.",
  openGraph: {
    title: "Hammam Muhammad Yazid | Backend & Distributed Systems Engineer",
    description:
      "Backend systems, peer-to-peer protocols, real-time competition infrastructure, and distributed software engineering.",
    type: "website",
    locale: "en_US",
  },
};

// Sync saved theme before paint so Night Horizon users never see a light flash.
const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('hmy-theme');
    if (saved === 'dark' || saved === 'light') {
      document.documentElement.setAttribute('data-theme', saved);
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${silkscreen.variable} ${plexSans.variable} ${plexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased selection:bg-[var(--accent-primary)] selection:text-[var(--accent-on-primary)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:border-2 focus:border-[var(--border-default)] focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:font-semibold focus:text-[var(--accent-on-primary)]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
