import Header from "@/components/Header";
import Search from "@/components/Search";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div>
      <Header />
      <Search />
      <div className="flex flex-col items-start mx-5 border border-solid border-gray-500 rounded-2xl py-10">
        <h2 className="text-2xl font-bold p-2">Até 40% OFF</h2>
        <p className="text-sm font-semibold p-2">NO SEU PRIMEIRO PEDIDO</p>
        <Button className="m-2 hover:bg-black hover:text-amber-300">
          PEDIR AGORA
        </Button>
      </div>
    </div>
  );
}
