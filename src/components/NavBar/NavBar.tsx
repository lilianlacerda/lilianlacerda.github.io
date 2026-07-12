import { useState } from "react";
import { ListIcon, XIcon } from "@phosphor-icons/react";

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  // descer na página para a seção que o usuário clicou
  const handleSmoothScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  const navItems = [
    { label: "Início", id: "hero" },
    { label: "Sobre", id: "about" },
    { label: "Projetos", id: "projects" },
    { label: "Contato", id: "contact" },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full bg-pumpkin-spice-1000 text-zinc-100 border-b border-pumpkin-spice-700/30 shadow-md z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <a
            href="#hero"
            className="flex items-center gap-2.5 group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-full bg-zinc-800/90 border border-zinc-700/60 flex items-center justify-center p-1 group-hover:bg-zinc-700/80 transition-colors shrink-0">
              <img
                src="https://ik.imagekit.io/lilianraiany/favicon.ico?updatedAt=1782211832252"
                alt="Logo Lilian"
                className="w-full h-full object-contain group-hover:rotate-12 transition-transform duration-300"
              />
            </div>

            {/* Seu nome ao lado com a nova fonte Roboto */}
            <span className="font-bold text-lg tracking-tight group-hover:text-pumpkin-spice-400 transition-colors">
              Lilian<span className="text-pumpkin-spice-500">.dev</span>
            </span>
          </a>

          {/* VERSÃO DESKTOP */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleSmoothScroll(item.id)}
                className="cursor-pointer text-zinc-300 hover:text-pumpkin-spice-400 transition-colors duration-300 font-medium"
              >
                {item.label}
              </button>
            ))}
          </div>
          {/* VERSAO MOBILE */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-zinc-400 hover:text-pumpkin-spice-500 transition-colors cursor-pointer"
            aria-label="Abrir menu de navegação"
          >
            {isOpen ? <XIcon size={24} /> : <ListIcon size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden bg-zinc-900 border-t border-zinc-800 py-2 animate-fadeIn">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleSmoothScroll(item.id)}
                className="w-full text-left px-6 py-3 text-zinc-300 hover:bg-zinc-800 hover:text-pumpkin-spice-400 transition-all cursor-pointer font-medium block"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>
    </>
  );
}

export default NavBar;
