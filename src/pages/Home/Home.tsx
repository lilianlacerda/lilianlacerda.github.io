import { ArrowDownIcon, DownloadSimpleIcon } from "@phosphor-icons/react";
import { AnimatedBackground } from "../../components/AnimatedBackground/AnimatedBackground";
import AnimatedSubTitle from "../../components/AnimatedSubTitle/AnimatedSubTitle";

function Home() {
  const irParaProjetos = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const linkCurriculo =
    "https://drive.google.com/file/d/1ldxDz3fR9bDDYMsW31K6jjjZ7R-9jm9a/view?usp=sharing";
  return (
    <>
      <section
        id="hero"
        className="relative min-h-screen w-full bg-pumpkin-spice-1000 text-zinc-100 flex items-center pt-16 overflow-hidden"
      >
        {/* Container principal centralizado */}
        <div className="max-w-6xl mx-auto px-4 w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center z-10">
          {/* LADO ESQUERDO: IMAGEM (Ocupa 5 colunas no desktop) */}
          <div className="col-span-1 md:col-span-5 flex justify-center relative order-1 md:order-2">
            {/* Fundo Animado posicionado absolutamente atrás da foto */}
            <div className="absolute w-[140%] -top-20 pointer-events-none opacity-40 md:opacity-100">
              <AnimatedBackground />
            </div>

            {/* Foto com borda sutil em laranja */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-full md:h-auto aspect-square max-w-[360px]">
              <img
                src="https://ik.imagekit.io/lilianraiany/sobre_mim"
                alt="Foto de Lilian Lacerda"
                className="w-full h-full object-cover rounded-full border border-pumpkin-spice-700/40 shadow-xl"
              />
            </div>
          </div>

          {/* LADO DIREITO: TEXTOS E BOTÕES (Ocupa 7 colunas no desktop) */}
          <div className="col-span-1 md:col-span-7 text-center md:text-left order-2 md:order-1 space-y-4">
            <div>
              <span className="text-pumpkin-spice-500 font-semibold tracking-wide text-sm sm:text-base uppercase block mb-1">
                Olá, eu sou
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-zinc-100">
                Lilian Lacerda
              </h1>
            </div>

            {/* Seu componente de subtítulo animado */}
            <div className="py-2 text-zinc-300">
              <AnimatedSubTitle />
            </div>

            {/* BOTÕES DE AÇÃO */}
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-4">
              {/* Botão Currículo (Download) */}
              <a
                href={linkCurriculo}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-pumpkin-spice-500 hover:bg-pumpkin-spice-400 text-zinc-950 font-bold px-6 py-3 rounded-lg transition-all duration-300 shadow-lg hover:-translate-y-0.5 cursor-pointer"
              >
                <DownloadSimpleIcon size={20} weight="bold" />
                <span>Currículo</span>
              </a>

              {/* Novo Botão: Ver Projetos (CTA Interno) */}
              <button
                onClick={irParaProjetos}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-zinc-900 border border-zinc-700 hover:border-pumpkin-spice-500 text-zinc-200 hover:text-pumpkin-spice-400 font-semibold px-6 py-3 rounded-lg transition-all duration-300 cursor-pointer"
              >
                <span>Ver Projetos</span>
                <ArrowDownIcon size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
