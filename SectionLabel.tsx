import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quiet Mood | Coming Soon",
  description: "A quiet, nostalgic brand teaser site inspired by white tees, denim, silver accessories and motel culture.",
  openGraph: {
    title: "Quiet Mood | Coming Soon",
    description: "Quiet mood, small playful. A brand currently preparing its first collection.",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
