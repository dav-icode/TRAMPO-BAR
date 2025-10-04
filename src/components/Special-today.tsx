import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { HeartIcon, MusicIcon } from "lucide-react";
import { db } from "@/lib/prisma";
const SpecialToday = async () => {
  const produtos = await db.produto.findMany({
    where: {
      imagemUrl: { not: null },
    },
    select: {
      nome: true,
      descricao: true,
      preco: true,
      imagemUrl: true,
    },
  });
  return (
    <>
      {/* Especial de Hoje */}
      <div className="flex items-center justify-between p-5 mx-8">
        <div className="flex items-center gap-2">
          <MusicIcon
            size={25}
            className="p-1 bg-yellow-500 rounded-md text-black"
          />
          <p>Especial de Hoje</p>
        </div>

        <p className="text-yellow-500 cursor-pointer hover:underline">
          Ver Tudo
        </p>
      </div>

      {/* Produtos */}
      <div className="overflow-x-auto scrollbar-hide px-4 py-2 border-b border-solid border-yellow-500 mx-10 mb-5 ">
        <div className="flex gap-4 mb-5">
          {produtos.map((produto) => (
            <div key={produto.nome} className="flex-shrink-0 w-72">
              <div
                className={`bg-gradient-to-b from-[#1A1A1A] to-[#1A1A1A] rounded-2xl overflow-hidden`}
              >
                {/* Imagem */}
                <div className="relative h-48">
                  <Badge className="absolute top-3 right-3 bg-black p-2 rounded-full cursor-pointer">
                    <HeartIcon className="h-4 w-4 text-red-500" />
                  </Badge>
                  <Image
                    src={produto.imagemUrl || "/placeholder-food.jpg"}
                    alt={produto.nome}
                    fill
                    className="object-cover rounded-2xl cursor-pointer"
                  />
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="text-white font-bold text-lg">
                    {produto.nome}
                  </h3>
                  <p className="text-gray-300 text-sm line-clamp-2">
                    {produto.descricao}
                  </p>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-yellow-400 font-bold text-xl">
                      R$ {produto.preco.toFixed(2)}
                    </span>
                    <button className="bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-2 rounded-lg font-bold transition-colors">
                      Pedir
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default SpecialToday;
