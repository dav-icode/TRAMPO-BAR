import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import {
  Beer,
  CalendarIcon,
  ChevronRightIcon,
  Clock,
  HomeIcon,
  Link,
  LogInIcon,
  MapPin,
  MenuIcon,
  MusicIcon,
  Phone,
  UserIcon,
  Utensils,
} from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";

const SideBar = () => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="hover:bg-yellow-500/10 hover:text-yellow-500 transition-colors"
        >
          <MenuIcon size={28} />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className="w-[350px] bg-gradient-to-b from-black to-gray-900 border-l border-yellow-500/20 p-0 overflow-y-auto"
      >
        {/* Header da Sidebar */}
        <div className="sticky top-0 bg-black/95 backdrop-blur-sm border-b border-yellow-500/20 p-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
              <MusicIcon size={24} className="text-black" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">TRAMPO BAR</h1>
              <p className="text-xs text-gray-400 flex items-center gap-1">
                <MapPin size={12} className="text-yellow-500" />
                Boituva, SP
              </p>
            </div>
          </div>
        </div>

        {/* Card de Login */}
        <div className="p-6">
          <Card className="border border-yellow-500/20 bg-gradient-to-br from-gray-900 to-black hover:border-yellow-500/40 transition-all cursor-pointer group">
            <CardContent className="flex items-center gap-3 p-4">
              <div className="w-12 h-12 bg-yellow-500/10 rounded-full flex items-center justify-center group-hover:bg-yellow-500/20 transition-colors">
                <UserIcon size={24} className="text-yellow-500" />
              </div>
              <div className="flex-1">
                <CardTitle className="text-base">Visitante</CardTitle>
                <CardDescription className="text-xs text-gray-400 flex items-center gap-1">
                  <LogInIcon size={12} />
                  Fazer Login
                </CardDescription>
              </div>
              <ChevronRightIcon
                size={20}
                className="text-gray-600 group-hover:text-yellow-500 transition-colors"
              />
            </CardContent>
          </Card>
        </div>

        {/* Menu de Navegação */}
        <nav className="px-6 space-y-2">
          <Button className="w-full justify-start gap-3 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold h-12">
            <HomeIcon size={20} />
            <span className="flex-1 text-left">Home</span>
            <ChevronRightIcon size={18} />
          </Button>

          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-gray-300 hover:text-white hover:bg-white/5 font-semibold h-12 group"
          >
            <CalendarIcon
              size={20}
              className="group-hover:text-yellow-500 transition-colors"
            />
            <span className="flex-1 text-left">Eventos</span>
            <ChevronRightIcon
              size={18}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            />
          </Button>

          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-gray-300 hover:text-white hover:bg-white/5 font-semibold h-12 group"
          >
            <Utensils
              size={20}
              className="group-hover:text-yellow-500 transition-colors"
            />
            <span className="flex-1 text-left">Cardápio</span>
            <ChevronRightIcon
              size={18}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            />
          </Button>

          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-gray-300 hover:text-white hover:bg-white/5 font-semibold h-12 group"
          >
            <Beer
              size={20}
              className="group-hover:text-yellow-500 transition-colors"
            />
            <span className="flex-1 text-left">Drinks</span>
            <ChevronRightIcon
              size={18}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            />
          </Button>

          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-gray-300 hover:text-white hover:bg-white/5 font-semibold h-12 group"
          >
            <MapPin
              size={20}
              className="group-hover:text-yellow-500 transition-colors"
            />
            <span className="flex-1 text-left">Localização</span>
            <ChevronRightIcon
              size={18}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            />
          </Button>
        </nav>

        {/* Informações de Contato */}
        <div className="p-6 space-y-3 mt-6">
          {/* Horário */}
          <Card className="border border-yellow-500/10 bg-gradient-to-br from-gray-900/50 to-black/50">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-yellow-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock size={20} className="text-yellow-500" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-sm mb-2 flex items-center gap-2">
                    Horário de Funcionamento
                    <span className="px-2 py-0.5 bg-green-500/20 text-green-500 text-xs rounded-full">
                      Aberto
                    </span>
                  </CardTitle>
                  <div className="space-y-1">
                    <CardDescription className="text-xs text-gray-400">
                      Ter-Qui: 18h-00h
                    </CardDescription>
                    <CardDescription className="text-xs text-gray-400">
                      Sex-Sáb: 18h-02h
                    </CardDescription>
                    <CardDescription className="text-xs text-gray-400">
                      Dom: 18h-23h
                    </CardDescription>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contato */}
          <Card className="border border-yellow-500/10 bg-gradient-to-br from-gray-900/50 to-black/50">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-yellow-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone size={20} className="text-yellow-500" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-sm mb-2">Contato</CardTitle>
                  <div className="space-y-1">
                    <Link
                      href="tel:+5515999999999"
                      className="text-xs text-gray-400 hover:text-yellow-500 transition-colors block"
                    >
                      (15) 99999-9999
                    </Link>
                    <Link
                      href="mailto:contato@trampobar.com"
                      className="text-xs text-gray-400 hover:text-yellow-500 transition-colors block"
                    >
                      contato@trampobar.com
                    </Link>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer da Sidebar */}
        <div className="p-10 border-t border-yellow-500/10">
          <p className="text-xs text-center text-gray-500">© 2025 Trampo Bar</p>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default SideBar;
