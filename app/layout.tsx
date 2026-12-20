import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tirtharaj & Deeplina — Reception Invitation | 28.01.2027",
  description:
    "Mr. Tarun Bhadra & Mrs. Shyamali Bhadra cordially request your gracious presence and blessings at the Reception Ceremony of Tirtharaj & Deeplina on 28 January 2027 in Kalyani, Nadia.",
  openGraph: {
    title: "Tirtharaj & Deeplina — Reception Invitation",
    description:
      "Join us on 28 January 2027 at A-2/111, A-Block, Kalyani, Nadia to celebrate the Reception Ceremony of Tirtharaj & Deeplina.",
    images: ["/images/couple.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#5A0815",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Great+Vibes&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#7A0E1E] selection:text-[#FBF6EC]">
        {children}
      </body>
    </html>
  );
}
