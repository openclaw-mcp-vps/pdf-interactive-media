import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PDF Interactive Media – Embed Games & Quizzes in PDFs",
  description: "Visual editor to embed interactive JavaScript elements—games, quizzes, forms—into PDFs. Upload, place widgets, download enhanced PDFs."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b9c16520-bd2a-4bc3-b44b-47ff736fd171"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
