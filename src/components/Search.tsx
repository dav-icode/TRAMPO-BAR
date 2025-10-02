import { Input } from "@/components/ui/input";
import { SearchIcon } from "lucide-react";

const Search = () => {
  return (
    <div className="relative p-4">
      <SearchIcon className="absolute left-8 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
      <Input
        placeholder="Buscar pratos ou bebidas... "
        className="px-10 py-7 rounded-2xl"
      />
    </div>
  );
};

export default Search;
