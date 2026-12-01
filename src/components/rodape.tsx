import Image from "next/image";
import Link from "next/link";
import { EMPRESA, SERVICOS } from "@/content/site";
import { linkJao } from "@/lib/whatsapp";

export function Rodape() {
  return (
    <footer className="bg-mata-3 text-white/70">
      <div className="mx-auto max-w-7xl px-5 pt-20 md:px-8">
        <p className="titulo max-w-4xl text-[clamp(2.2rem,5vw,4.2rem)] text-white">
          Cuidamos do seu espaço. <em className="text-capim">Valorizamos seu patrimônio.</em>
        </p>

        <div className="mt-16 grid gap-12 border-t border-white/10 pt-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Image src="/logo-claro.png" alt="Seu Quintal em Dia" width={900} height={388} className="h-14 w-auto" />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed">Limpeza, manutenção, conservação e valorização de imóveis em {EMPRESA.regiao}.</p>
          </div>
          <div>
            <p className="rotulo text-white/45">Serviços</p>
            <ul className="mt-5 space-y-2.5 text-[15px]">
              {SERVICOS.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <Link className="transition-colors hover:text-white" href={`/servicos#${s.id}`}>
                    {s.nome}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="rotulo text-white/45">Navegue</p>
            <ul className="mt-5 space-y-2.5 text-[15px]">
              <li><Link className="transition-colors hover:text-white" href="/servicos">Todos os serviços</Link></li>
              <li><Link className="transition-colors hover:text-white" href="/lotes">Imóveis à venda</Link></li>
              <li><Link className="transition-colors hover:text-white" href="/anuncie">Anuncie seu imóvel</Link></li>
              <li><Link className="transition-colors hover:text-white" href="/privacidade">Privacidade</Link></li>
            </ul>
          </div>
          <div>
            <p className="rotulo text-white/45">Atendimento</p>
            <p className="mt-5 text-[15px] leading-relaxed">WhatsApp com o {EMPRESA.assistente}, nosso assistente virtual, que chama a equipe quando precisa.</p>
            <a
              className="mt-3 inline-block text-lg font-semibold text-white transition-colors hover:text-capim"
              href={linkJao("Olá! Vim pelo site da Seu Quintal em Dia.", "/rodape")}
              target="_blank"
              rel="noopener noreferrer"
            >
              {EMPRESA.whatsappExibicao}
            </a>
          </div>
        </div>
      </div>
      <div className="mt-16 border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 pb-28 text-sm text-white/45 sm:flex-row sm:justify-between md:px-8">
          <p>© {new Date().getFullYear()} {EMPRESA.nome}</p>
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            <span>Site e atendimento digital: Éden Tecnologia</span>
            <Link href="/painel" className="transition-colors hover:text-white">
              Área da equipe
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
