import { CodeIcon, FolderIcon, UsersIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";

// Tipagem sutil para os dados que vamos usar do GitHub
interface GithubData {
  followers: number;
  public_repos: number;
}

function About() {
  const [gitHubData, setGitHubData] = useState<GithubData | null>(null);
  const [loading, setLoading] = useState(true);

  const githubUsername = "lilianlacerda"; // Seu usuário do GitHub

  useEffect(() => {
    // Busca os dados do seu perfil na API do GitHub
    fetch(`https://api.github.com/users/${githubUsername}`)
      .then((response) => response.json())
      .then((data) => {
        setGitHubData({
          followers: data.followers || 0,
          public_repos: data.public_repos || 0,
        });
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erro ao buscar dados do GitHub:", error);
        setLoading(false);
      });
  }, []);
  return (
    <>
      <section
        id="about"
        className="w-full bg-pumpkin-spice-1000 text-zinc-100 py-20 border-b border-pumpkin-spice-700/10"
      >
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          {/* LADO ESQUERDO: PAINEL DE ESTATÍSTICAS DO GITHUB (5 colunas) */}
          <div className="col-span-1 md:col-span-5 grid grid-cols-2 gap-4 order-2 md:order-1">
            {/* Card 1: Repositórios */}
            <div className="bg-pumpkin-spice-1050 p-6 rounded-xl border border-zinc-800 hover:border-pumpkin-spice-700/40 transition-all flex flex-col justify-between h-36 group">
              <div className="flex justify-between items-start">
                <span className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">
                  Projetos
                </span>
                <FolderIcon
                  size={24}
                  className="text-pumpkin-spice-500 group-hover:scale-110 transition-transform"
                />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-zinc-100">
                  {loading ? "..." : gitHubData?.public_repos}
                </h3>
                <p className="text-zinc-500 text-xs mt-1">
                  Repositórios públicos
                </p>
              </div>
            </div>

            {/* Card 2: Seguidores */}
            <div className="bg-pumpkin-spice-1050 p-6 rounded-xl border border-zinc-800 hover:border-pumpkin-spice-700/40 transition-all flex flex-col justify-between h-36 group">
              <div className="flex justify-between items-start">
                <span className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">
                  Conexões
                </span>
                <UsersIcon
                  size={24}
                  className="text-pumpkin-spice-500 group-hover:scale-110 transition-transform"
                />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-zinc-100">
                  {loading ? "..." : gitHubData?.followers}
                </h3>
                <p className="text-zinc-500 text-xs mt-1">
                  Seguidores no GitHub
                </p>
              </div>
            </div>

            {/* Card 3: Caixa de Destaque - Stack Principal (Ocupa as 2 colunas embaixo) */}
            <div className="col-span-2 bg-gradient-to-br from-pumpkin-spice-1050 to-pumpkin-spice-950/30 p-6 rounded-xl border border-zinc-800 hover:border-pumpkin-spice-700/30 transition-all flex items-center gap-4">
              <div className="p-3 bg-pumpkin-spice-500/10 rounded-lg text-pumpkin-spice-500">
                <CodeIcon size={28} weight="bold" />
              </div>
              <div>
                <h4 className="text-zinc-200 font-bold text-sm">
                  Foco Tecnológico
                </h4>
                <p className="text-zinc-400 text-xs mt-0.5">
                  Desenvolvimento de sistemas robustos e escaláveis de ponta a
                  ponta.
                </p>
              </div>
            </div>
          </div>

          {/* LADO DIREITO: SEU TEXTO DE SOBRE (7 colunas) */}
          <div className="col-span-1 md:col-span-7 order-1 md:order-2 space-y-6">
            <div className="relative">
              <span className="text-pumpkin-spice-500 font-mono text-sm tracking-wider uppercase block mb-1">
                Minha Jornada
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-100">
                Sobre mim
              </h2>
              <div className="h-1 w-12 bg-pumpkin-spice-500 rounded mt-2"></div>
            </div>

            {/* O seu texto perfeitamente formatado */}
            <div className="text-zinc-300 space-y-4 text-base leading-relaxed font-normal">
              <p>
                Olá! Sou{" "}
                <span className="text-zinc-100 font-semibold">Lilian</span>,
                apaixonada por tecnologia e desenvolvimento de software.
                Atualmente estou construindo minha carreira como desenvolvedora{" "}
                <span className="text-pumpkin-spice-400 font-medium">
                  Full Stack
                </span>
                , com foco em{" "}
                <span className="text-zinc-100 font-medium border-b border-zinc-700">
                  Java, Spring Boot e React
                </span>
                .
              </p>
              <p>
                Minha experiência anterior em liderança e suporte técnico me
                ensinou a resolver problemas de forma estratégica, trabalhar em
                equipe e manter o foco na experiência do usuário.
              </p>
              <p>
                Gosto de aprender novas tecnologias, desenvolver projetos
                práticos e transformar conhecimento em soluções que façam a
                diferença. Este portfólio reúne alguns dos projetos que marcaram
                minha jornada e representam minha evolução constante como
                profissional de tecnologia.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
