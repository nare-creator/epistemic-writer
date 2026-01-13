import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Epistemic Writer",
  description: "A tool for perspectival writing and knowledge exploration",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
