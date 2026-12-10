import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pathways AI — Interview preparation, built around you",
  description:
    "Turn your resume, target role, and company research into a practical interview preparation plan.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
