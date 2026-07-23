import {
  ArrowSquareOutIcon,
  GitForkIcon,
  GithubLogoIcon,
  StarIcon,
} from "@phosphor-icons/react";
import { useEffect, useState } from "react";

interface Repository {
  id: number;
  name: string;
  description: string;
  html_url: string;
  homepage: string;
  topics: string[];
  stargazers_count: number;
  forks_count: number;
}

function Projects() {
  const [projects, setProjects] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);

  const githubUsername = "lilianlacerda";

  useEffect(() => {
    // Busca os repositórios ordenados pelos mais recentes
    fetch(
      `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=100`,
    )
      .then((response) => response.json())
      .then((data: Repository[]) => {
        // Só entram projetos que você deu estrela (stargazers_count > 0)
        const filtered = data.filter((repo) => repo.stargazers_count > 0);
        setProjects(filtered);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erro ao buscar projetos do GitHub:", error);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <section
        id="projects"
        className="w-full bg-pumpkin-spice-1000 text-zinc-100 py-20"
      >
        <div className="max-w-6xl mx-auto px-4">
          {/* TÍTULO DA SEÇÃO */}
          <div className="text-center md:text-left mb-12">
            <span className="text-pumpkin-spice-500 font-mono text-sm tracking-wider uppercase block mb-1">
              Meu Trabalho
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-100">
              Projetos em Destaque
            </h2>
            <div className="h-1 w-12 bg-pumpkin-spice-500 rounded mt-2 mx-auto md:mx-0"></div>
          </div>

          {/* LOADING STATE */}
          {loading ? (
            <div className="text-center py-12 text-zinc-400">
              <p className="animate-pulse">Carregando projetos incríveis...</p>
            </div>
          ) : (
            /* GRID DOS CARDS DE PROJETOS */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="bg-pumpkin-spice-1050 border border-zinc-800 hover:border-pumpkin-spice-700/40 rounded-xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-lg group"
                >
                  {/* Topo do Card: Nome e Ícone */}
                  <div>
                    <div className="flex justify-between items-start gap-2 mb-3">
                      <h3 className="font-bold text-lg text-zinc-100 group-hover:text-pumpkin-spice-400 transition-colors line-clamp-1 capitalize">
                        {project.name.replace(/-/g, " ")}{" "}
                        {/* Troca hífens por espaços */}
                      </h3>
                      <GithubLogoIcon
                        size={22}
                        className="text-zinc-500 shrink-0"
                      />
                    </div>

                    {/* Descrição do Repositório */}
                    <p className="text-zinc-400 text-sm leading-relaxed line-clamp-3 mb-4">
                      {project.description ||
                        "Sem descrição disponível no GitHub. Adicione uma descrição no seu repositório!"}
                    </p>
                  </div>

                  {/* Rodapé do Card: Tech Tag, Stats e Links */}
                  <div className="mt-4 space-y-4">
                    {/* Tags e Métricas do GitHub */}
                    <div className="flex items-center justify-between border-t border-zinc-800/60 pt-4">
                      {/* Tag de Linguagem Principal */}
                      {project.topics?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {project.topics.slice(0, 3).map((topic, index) => (
                            <span
                              key={index}
                              className="text-xs font-semibold bg-pumpkin-spice-500/10 text-pumpkin-spice-400 px-2.5 py-1 rounded-md"
                            >
                              {topic.toUpperCase()}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Mini Stats (Stars e Forks) */}
                      <div className="flex items-center gap-3 text-zinc-500 text-xs">
                        <span className="flex items-center gap-1">
                          <StarIcon
                            size={14}
                            weight="fill"
                            className="text-amber-500"
                          />
                          {project.stargazers_count}
                        </span>
                        <span className="flex items-center gap-1">
                          <GitForkIcon size={14} />
                          {project.forks_count}
                        </span>
                      </div>
                    </div>

                    {/* Links de Ação */}
                    <div className="flex items-center gap-4 text-sm font-medium pt-1">
                      <a
                        href={project.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-pumpkin-spice-400 transition-colors cursor-pointer"
                      >
                        <span>Código</span>
                        <ArrowSquareOutIcon size={16} />
                      </a>

                      {/* Só mostra o link do Deploy/Demo se você tiver preenchido o campo "Website" no GitHub */}
                      {project.homepage && (
                        <a
                          href={project.homepage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-pumpkin-spice-500 hover:text-pumpkin-spice-400 transition-colors cursor-pointer"
                        >
                          <span>Demo Live</span>
                          <ArrowSquareOutIcon size={16} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Projects;
