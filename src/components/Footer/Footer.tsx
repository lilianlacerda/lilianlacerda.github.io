import {
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
} from "@phosphor-icons/react";

function Footer() {
  const anoAtual = new Date().getFullYear();
  return (
    <>
      <footer className="w-full bg-pumpkin-spice-1000 text-zinc-100 border-t border-pumpkin-spice-700/30 py-8 mt-auto">
        <div className="max-w-6xl mx-auto px-4 flex flex-col items-center gap-4 md:flex-row md:justify-between">
          <p className="text-zinc-400 text-sm text-center md:text-left">
            Desenvolvido por{" "}
            <span className="text-pumpkin-spice-500 font-medium hover:text-pumpkin-spice-400 transition-colors cursor-pointer">
              Lilian Lacerda
            </span>{" "}
            | Copyright © {anoAtual}
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/lilianlacerda"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-pumpkin-spice-500 transition-colors cursor-pointer p-1"
              aria-label="Acessar GitHub"
            >
              <GithubLogoIcon size={22} />
            </a>
            <a
              href="https://www.linkedin.com/in/lilianraianylacerda/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-pumpkin-spice-500 transition-colors cursor-pointer p-1"
              aria-label="Acessar LinkedIn"
            >
              <LinkedinLogoIcon size={22} />
            </a>
            <a
              href="mailto:lilianraiany@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-pumpkin-spice-500 transition-colors cursor-pointer p-1"
              aria-label="Enviar E-mail"
            >
              <EnvelopeSimpleIcon size={22} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
