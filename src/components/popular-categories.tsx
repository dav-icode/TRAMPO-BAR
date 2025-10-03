import { StarIcon } from "lucide-react";

const pooularCategories = () => {
  return (
    <div className="flex items-center justify-between p-5 mx-8">
      <div className="flex items-center gap-2">
        <StarIcon
          size={25}
          className="p-1 bg-yellow-500 rounded-md text-black"
        />
        <p>Categorias Populares</p>
      </div>

      <p className="text-yellow-500 cursor-pointer hover:underline">Ver Tudo</p>
    </div>
  );
};

export default pooularCategories;
