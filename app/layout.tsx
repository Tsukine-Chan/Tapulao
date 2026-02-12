import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mount Tapulao | High Peak of Zambales",
  description:
    "Plan your Mount Tapulao adventure with trail highlights, planning tips, and local insights for the High Peak of Zambales.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="page">{children}</body>
    </html>
  );
}
