import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "@/app/globals.css";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Ponto Cego - Conclua sua inscricao",
  description:
    "Responda ao quiz para concluir sua inscricao no Ponto Cego.",
};

export default function QuizLayout({ children }: { children: ReactNode }) {
  return (
    <div className={inter.className}>
      <main>{children}</main>
      <Analytics />
    </div>
  );
}
