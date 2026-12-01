import Link from "next/link";

export default function NaoEncontrado() {
  return (
    <section className="mx-auto max-w-3xl px-5 pb-28 pt-44 text-center">
      <p className="rotulo text-concreto">Página não encontrada</p>
      <h1 className="titulo mt-5 text-[clamp(2.6rem,6vw,4.6rem)]">
        Esse caminho <em>o mato cobriu</em>.
      </h1>
      <p className="mt-5 text-tinta/65">O endereço pode ter mudado ou o imóvel já foi vendido.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-full bg-mata px-7 py-3.5 text-[15px] font-semibold text-white hover:bg-mata-2">
          Ir para o início
        </Link>
        <Link href="/lotes" className="rounded-full border border-mata/20 px-7 py-3.5 text-[15px] font-semibold text-mata hover:bg-mata hover:text-white">
          Ver imóveis
        </Link>
      </div>
    </section>
  );
}
