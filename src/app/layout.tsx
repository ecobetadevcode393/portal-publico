import type { Metadata } from "next";
import "./globals.css";
import { RootLayout } from "@/site/layouts/RootLayout";

export const metadata: Metadata = {
  title: "Eco beta",
  description: "Aplicação Eco Beta ",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-PT">
      <body>
        <RootLayout>{children}</RootLayout>
      </body>
    </html>
  );
}
