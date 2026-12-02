import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AmbientLabCanvas } from "@/components/motion/AmbientLabCanvas";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { PageTransition } from "@/components/motion/PageTransition";
import { getPublicSiteSettings } from "@/lib/content-service";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://ieee-its-srmist.vercel.app"
  ),
  title: {
    default: "IEEE Information Theory Society | SRM IST Kattankulathur",
    template: "%s | IEEE Information Theory Society — SRM IST",
  },
  description:
    "Official Student Branch Chapter of the IEEE Information Theory Society at SRM Institute of Science and Technology (CTECH, School of Computing). Where rigorous mathematical foundations meet real-world software simulations.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    title: "IEEE Information Theory Society — SRM IST",
    description:
      "Welcoming New Ideas and New Ideologies. Official Student Branch Chapter under Dept. of Computing Technologies (CTECH), SRM IST.",
    images: ["/assets/inaugural-poster.png"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getPublicSiteSettings();

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-[#171A17] text-[#F3EFE5]">
        <MotionProvider>
          <AmbientLabCanvas />
          <Navbar settings={settings} />
          <main className="relative z-10 flex flex-1 flex-col">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer settings={settings} />
        </MotionProvider>
      </body>
    </html>
  );
}
