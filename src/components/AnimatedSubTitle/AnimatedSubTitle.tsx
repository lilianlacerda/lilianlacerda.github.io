function AnimatedSubTitle() {
  return (
    <div className="flex items-center justify-center md:justify-start gap-2 h-12 text-zinc-100 font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight">
      {/* Texto Estático */}
      <span>Building</span>

      {/* Container dos textos que caem (Substitui o DroppingTexts) */}
      <div className="relative inline-block text-left h-full w-[160px] sm:w-[200px] vertical-baseline">
        <div
          className="absolute font-light text-0 opacity-0 -ml-[30px] animate-roll"
          style={{ animationDelay: "0s" }}
        >
          Frontend
        </div>

        <div
          className="absolute font-light text-0 opacity-0 -ml-[30px] animate-roll"
          style={{ animationDelay: "2s" }}
        >
          Backend
        </div>

        <div
          className="absolute font-light text-0 opacity-0 -ml-[30px] animate-roll"
          style={{ animationDelay: "4s" }}
        >
          Databases
        </div>

        <div
          className="absolute font-light text-0 opacity-0 -ml-[30px] animate-roll text-pumpkin-spice-500"
          style={{ animationDelay: "6s" }}
        >
          Solutions!
        </div>
      </div>
    </div>
  );
}

export default AnimatedSubTitle;
