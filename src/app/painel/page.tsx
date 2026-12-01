import type { Metadata } from "next";
import { Painel } from "@/components/painel/painel";

export const metadata: Metadata = {
  title: "Área da equipe",
  robots: { index: false, follow: false },
};

export default function PaginaPainel() {
  return (
    <section className="min-h-[80svh] bg-creme pb-24 pt-28 md:pt-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Painel />
      </div>
    </section>
  );
}
