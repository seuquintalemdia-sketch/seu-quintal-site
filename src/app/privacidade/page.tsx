import type { Metadata } from "next";
import { EMPRESA } from "@/content/site";

export const metadata: Metadata = { title: "Privacidade", description: "Como a Seu Quintal em Dia trata os seus dados." };

export default function Privacidade() {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-36 md:pt-40 [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:font-medium [&_p]:mt-3 [&_p]:leading-relaxed [&_p]:text-tinta/80">
      <p className="rotulo text-concreto">Privacidade</p>
      <h1 className="titulo mt-3 text-4xl md:text-5xl">Como cuidamos dos seus dados</h1>
      <p>
        A {EMPRESA.nome} usa os dados que você envia (nome, WhatsApp, local e informações do imóvel) só para responder ao seu pedido, marcar visitas e
        preparar orçamentos e anúncios. Não vendemos nem repassamos seus dados.
      </p>
      <h2>Atendimento pelo WhatsApp</h2>
      <p>
        O primeiro atendimento é feito pelo {EMPRESA.assistente}, nosso assistente virtual, que se apresenta como virtual logo no começo. Quando precisa,
        ele passa a conversa para uma pessoa da equipe. As conversas ficam registradas para dar continuidade ao seu atendimento.
      </p>
      <h2>Lotes anunciados</h2>
      <p>Na vitrine publicamos só as informações e fotos do imóvel que o proprietário autorizou. Dados pessoais do proprietário não aparecem no anúncio.</p>
      <h2>Seus direitos</h2>
      <p>
        Você pode pedir a qualquer momento para ver, corrigir ou apagar seus dados, ou para não receber mais mensagens. Basta escrever para o WhatsApp{" "}
        {EMPRESA.whatsappExibicao}.
      </p>
    </article>
  );
}
