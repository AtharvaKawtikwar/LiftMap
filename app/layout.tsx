import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LiftMap",
  description: "Track gym consistency, workout volume, streaks, and shareable recaps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased dark"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
