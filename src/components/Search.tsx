import { Input } from "@/components/ui/input";
import { SearchIcon } from "lucide-react";

const Search = () => {
  return (
    <div className="relative p-4">
      <SearchIcon className="absolute left-8 top-1/2 -translate-y-1/2 h-4 w-4 text-gray" />
      <Input
        style={{ backgroundColor: "#1A1A1A" }}
        placeholder="Buscar pratos ou bebidas... "
        className="px-10 py-7 rounded-2xl border border-none placeholder:text-gray-400 bg-gray-950"
      />
    </div>
  );
};

export default Search;
