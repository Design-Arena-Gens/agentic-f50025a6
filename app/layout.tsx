import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Veo 3.1 Cinematic Prompt Generator",
  description: "Transform messy ideas into professional structured JSON prompts for Veo 3.1 video generation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 min-h-screen">
        {children}
      </body>
    </html>
  );
}
