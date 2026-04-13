import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DealFlow AI",
  description: "Close freelance deals faster with AI-generated client emails"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
