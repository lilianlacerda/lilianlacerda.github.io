function Footer() {
  const data = new Date().getFullYear();
  return (
    <>
      <footer className="flex justify-center bg-slate-800 text-white">
        <div className="container flex flex-col items-center py-4">
          <p>Desenvolvido por Lilian Lacerda | Copiright: {data}</p>
        </div>
      </footer>
    </>
  );
}

export default Footer;
