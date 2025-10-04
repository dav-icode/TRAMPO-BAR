import SideBar from "./SideBar";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-sm border-b border-yellow-500/20">
      <div className="container mx-auto">
        <div className="flex items-center justify-between px-6 py-4">
          {/* Logo e Localização */}
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              TRAMPO-BAR
            </h1>
            <p className="text-xs text-gray-400 flex items-center gap-1">
              <span className="text-yellow-500">📍</span>
              Boituva, SP
            </p>
          </div>

          {/* Informações Adicionais - Desktop */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex flex-col items-end">
              <span className="text-xs text-gray-400">Aberto agora</span>
              <span className="text-sm text-yellow-500 font-semibold">
                Ter-Dom: 18h-2h
              </span>
            </div>

            <div className="flex flex-col items-end">
              <span className="text-xs text-gray-400">Contato</span>
              <span className="text-sm text-white font-semibold">
                (15) 99999-9999
              </span>
            </div>
          </div>

          {/* Menu Hamburguer */}
          <SideBar />
        </div>
      </div>
    </header>
  );
};

export default Header;
