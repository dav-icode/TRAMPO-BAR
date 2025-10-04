import { StarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { db } from "@/lib/prisma";

const pooularCategories = async () => {
  const categorias = await db.categoria.findMany({
    select: {
      nome: true,
      cor: true,
    },
  });
  return (
    <>
      <div className="flex items-center justify-between p-5 mx-8">
        <div className="flex items-center gap-2">
          <StarIcon
            size={25}
            className="p-1 bg-yellow-500 rounded-md text-black"
          />
          <p>Categorias Populares</p>
        </div>

        <p className="text-yellow-500 cursor-pointer hover:underline">
          Ver Tudo
        </p>
      </div>

      <div className="overflow-x-auto scrollbar-hide mx-10">
        <div className="flex gap-4 pb-2">
          {categorias.map((categoria) => (
            <div key={categoria.nome} className="flex-shrink-0 cursor-pointer">
              <div className="bg-[#1a1a1a] rounded-xl p-3 flex flex-col">
                <div
                  className={`w-24 h-24 ${categoria.cor} rounded-full mx-auto`}
                />
                <Button
                  variant={"ghost"}
                  className={`text-center  hover:bg-black transition p-5 rounded-2xl text-white mt-4`}
                >
                  <p className="text-sm">{categoria.nome}</p>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default pooularCategories;
