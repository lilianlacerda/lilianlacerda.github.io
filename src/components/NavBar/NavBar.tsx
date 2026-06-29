function NavBar() {
  return (
    <>
      <nav className="bg-slate-800 text-white shadow-md">
        <div className="max-w-7x1 mx-auto px-4 h-16 flex items-center justify-between">
          <div>
            <span>Logo</span>
          </div>
          <div className="flex space-x-6">
            <a href="#home">Início</a>
            <a href="#sobre">Sobre</a>
            <a href="#projetos">Projetos</a>
            <a href="#contato">Contato</a>
          </div>
        </div>
      </nav>
    </>
  );
}

export default NavBar;
