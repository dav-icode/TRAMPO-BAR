import { GuitarIcon, MusicIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { db } from "@/lib/prisma";

const Events = async () => {
  const eventos = await db.evento.findMany({
    select: {
      id: true,
      nome: true,
      data: true,
      corGradiente: true,
      horario: true,
    },
  });
  return (
    <div>
      <Carousel className="mx-auto max-w-xs">
        <CarouselContent>
          {eventos.map((evento, index) => (
            <CarouselItem key={index}>
              <div className="p-1">
                <Card
                  style={{ background: evento.corGradiente || "#1A1A1A" }}
                  className={`border-none`}
                >
                  <CardContent className="flex flex-col aspect-video items-start justify-end p-6 relative overflow-hidden">
                    {/* Badge "PRÓXIMO SHOW" - canto superior esquerdo */}
                    <div className="absolute top-4 left-4 bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-bold flex items-center gap-2">
                      <MusicIcon size={14} />
                      PRÓXIMO SHOW
                    </div>

                    {/* Ícone de guitarra - canto superior direito (se precisar) */}
                    <div className="absolute top-4 right-4">
                      <div className="bg-gray-900/50 p-2 rounded-full">
                        <GuitarIcon className="text-yellow-500" size={24} />
                      </div>
                    </div>

                    {/* Conteúdo principal - parte inferior */}
                    <div className="z-10 w-full">
                      <h3 className="text-white font-bold text-2xl mb-1">
                        {evento.nome}
                      </h3>
                      <p className="text-gray-300 text-sm">
                        {evento.data.toLocaleDateString("pt-BR", {
                          weekday: "short",
                          day: "2-digit",
                          month: "short",
                        })}{" "}
                        • {evento.horario}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
};

export default Events;
