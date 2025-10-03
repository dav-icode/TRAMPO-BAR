import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const Banner = () => {
  return (
    <Card className="bg-gradient-to-b from-yellow-500 to-orange-800 flex flex-col border-none py-20 mx-10 p-0">
      <CardHeader>
        <CardTitle className="text-black font-bold text-2xl">
          ATÉ 50% DE DESCONTO
        </CardTitle>
        <CardDescription className="text-black">
          NO SEU PRIMEIRO PEDIDO
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button className="text-yellow-500 bg-black">PEDIR AGORA</Button>
      </CardContent>
    </Card>
  );
};

export default Banner;
