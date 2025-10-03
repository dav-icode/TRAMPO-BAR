"use client";
/* eslint-disable @next/next/no-img-element */

import Banner from "@/components/Banner";
import Header from "@/components/Header";
import PopularCategories from "@/components/popular-categories";
import Search from "@/components/Search";
import { Button } from "@/components/ui/button";
import { GuitarIcon, HeartIcon, MusicIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function Home() {
  const categorias = [
    { nome: "Burgers", cor: "bg-orange-500" },
    { nome: "Porções", cor: "bg-yellow-400" },
    { nome: "Drinks", cor: "bg-green-400" },
    { nome: "Cervejas", cor: "bg-orange-600" },
  ];

  const produtos = [
    {
      nome: "Monster Burger",
      descricao: "200g picanha, bacon, cheddar...",
      preco: 43.99,
      imagem: "/burguer.png",
      cor: "bg-[#2A2A2A]",
    },
    {
      nome: "Mojito Especial",
      descricao: "Drink refrescant",
      preco: 18.0,
      imagem: "/drink.png",
      cor: "bg-[#2A2A2A]",
    },
  ];

  const eventos = [
    {
      nome: "Charlie Brow Junior",
      descricao: "Rock Night Live",
      data: "Sexta, 15 Nov • 21:00h",
      imagem: "/evento1.jpg",
      cor: "bg-gradient-to-br from-[#FF0080]-900 to-pink-900",
    },
    {
      nome: "Samba Night",
      descricao: "Ao vivo",
      data: "Sábado, 16 Nov • 20:00h",
      imagem: "/evento2.jpg",
      cor: "bg-gradient-to-br from-orange-900 to-red-900",
    },
  ];
  return (
    <div className="bg-gradient-to-b from-black to-gray-800">
      <Header />
      <Search />

      <Banner />
      <PopularCategories />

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
                    src={produto.imagem}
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

      <Carousel className="mx-auto max-w-xs">
        <CarouselContent>
          {eventos.map((evento, index) => (
            <CarouselItem key={index}>
              <div className="p-1">
                <Card className={`${evento.cor} border-none`}>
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
                      <p className="text-gray-300 text-sm">{evento.data}</p>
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
}
