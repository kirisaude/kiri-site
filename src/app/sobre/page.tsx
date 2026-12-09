import { Footer } from "@/components/Footer";
import { NavBack } from "@/components/NavBack";
import { KiriSymbol } from "@/components/KiriSymbol";

export default function SobrePage() {
  return (
    <div className="min-h-screen bg-creme overflow-x-hidden">
      <div className="w-full px-4 pt-4 pb-2">
        <NavBack label="Sobre a Kiri" />
      </div>

      <div className="max-w-3xl mx-auto pb-10 w-full px-2">

        {/* Cabeçalho — alinhado à esquerda */}
        <div className="px-[26px] pt-8">
          <div className="flex items-center gap-3">
            <KiriSymbol height={46} />
            <h1 className="font-serif text-[40px] md:text-[44px] font-medium leading-[1.15] tracking-[-0.02em] text-carvao m-0">
              Sobre a Kiri
            </h1>
          </div>
        </div>

        <div className="px-[26px] pt-[28px] flex flex-col gap-8">

          <p className="font-serif text-[19px] md:text-[21px] leading-[1.55] font-normal text-carvao m-0">
            Para famílias com crianças em suspeita de TEA, TDAH ou atraso de desenvolvimento, encontrar o profissional certo costuma ser uma segunda jornada, tão desgastante quanto o diagnóstico em si.
          </p>

          <div className="bg-white border-l-[3px] border-[#44606C] pl-5 pr-4 py-4 rounded-r-[8px] flex flex-col gap-4">
            <p className="text-[16px] md:text-[17px] leading-[1.75] text-cinza-texto m-0">
              O que se vê com frequência são famílias já exaustas chegando ao consultório. Não pela falta de diagnóstico, mas pela ausência de um caminho claro depois dele:
            </p>
            <ul className="flex flex-col gap-2.5 pl-1">
              {[
                "Listas desatualizadas, sem contexto sobre formação ou especialidade.",
                "Indicações informais sem nenhuma verificação de qualificação real.",
                "Impossibilidade de saber se o profissional realmente atua com neurodesenvolvimento infantil.",
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-[15.5px] md:text-[16.5px] leading-[1.6] text-cinza-texto">
                  <span className="text-ferrugem/50 mt-[4px] flex-shrink-0 text-[9px]">●</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pull-quote editorial */}
          <p className="font-serif text-[28px] md:text-[31px] font-medium leading-[1.2] tracking-[-0.01em] text-ardosia mt-2 m-0">
            A Kiri nasceu para mudar isso.
          </p>

          <p className="text-[16px] md:text-[17px] leading-[1.75] text-cinza-texto m-0">
            Não somos uma lista de nomes. Somos uma rede criteriosamente reunida: cada profissional é verificado quanto à formação e à atuação real na área. O objetivo é que a família chegue até o cuidador certo sem ter que percorrer um labirinto para isso.
          </p>

          <p className="text-[16px] md:text-[17px] leading-[1.75] text-cinza-texto m-0">
            O nome vem do kiri-kiri, o menor dos falcões, de visão aguçada e voo preciso.
          </p>

        </div>

        {/* Bloco final — borda esquerda ardósia, sem itálico centralizado — item 16 */}
        <div className="mx-[26px] mt-10 bg-white border-l-[3px] border-[#44606C] pl-5 pr-4 py-4 rounded-r-[8px]">
          <p className="text-[18px] md:text-[19px] leading-[1.65] text-carvao m-0">
            A ideia é essa: clareza onde costuma haver ruído.
          </p>
        </div>

        {/* Quem idealizou a Kiri */}
        <section className="mx-[26px] mt-14 pt-10 border-t border-linha">
          <p className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-ferrugem m-0">
            Quem idealizou a Kiri
          </p>

          <div className="mt-6 flex flex-col md:flex-row gap-7 md:gap-9 items-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/fotos/iohana-marques.jpg"
              alt="Iohana Marques, idealizadora da Kiri"
              width={900}
              height={900}
              loading="lazy"
              className="w-[180px] md:w-[220px] aspect-[4/5] object-cover object-center rounded-[10px] flex-shrink-0"
            />

            <div className="flex flex-col gap-4">
              <div>
                <h2 className="font-serif text-[30px] md:text-[34px] font-medium leading-[1.15] tracking-[-0.01em] text-carvao m-0">
                  Iohana Marques
                </h2>
                <p className="text-[14.5px] leading-[1.5] text-cinza-texto2 mt-1.5 m-0">
                  Médica (CRM-SP 255.630), residente de Psiquiatria na Escola Paulista de Medicina (UNIFESP)
                </p>
              </div>

              <p className="text-[16px] md:text-[17px] leading-[1.75] text-cinza-texto m-0">
                Antes da medicina, Iohana se formou em Engenharia Civil pela Escola Politécnica da USP. Depois vieram a formação em Yoga, um MBA em Gestão e Inovação em Saúde (PUC-RS), a graduação em Medicina pela Escola Bahiana de Medicina e Saúde Pública e a residência em Psiquiatria.
              </p>

              <p className="text-[16px] md:text-[17px] leading-[1.75] text-cinza-texto m-0">
                Da engenharia, Iohana trouxe o raciocínio de tratar um problema como um sistema a ser redesenhado. Da clínica, a certeza de que saber a formação de quem vai cuidar da criança, e se essa pessoa de fato atua com neurodesenvolvimento infantil, muda o cuidado que a família recebe. A Kiri é o encontro das duas coisas.
              </p>

              <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
                {[
                  { href: "https://draiohanamarques.com.br", label: "Site" },
                  { href: "https://www.instagram.com/draiohana.psiquiatria", label: "Instagram" },
                  { href: "https://www.linkedin.com/in/iohanamarques", label: "LinkedIn" },
                  { href: "https://busca-cv-lattes.cnpq.br/curriculo/2303845307433100", label: "Currículo Lattes" },
                ].map(({ href, label }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener"
                    className="text-[15px] font-medium text-ardosia underline underline-offset-[3px] decoration-ardosia/30 hover:decoration-ardosia"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Footer className="mx-[26px] mt-12" />
      </div>
    </div>
  );
}
