import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Limpar dados existentes
  await prisma.reserva.deleteMany();
  await prisma.produto.deleteMany();
  await prisma.evento.deleteMany();
  await prisma.categoria.deleteMany();
  await prisma.estabelecimento.deleteMany();

  const estabelecimento = await prisma.estabelecimento.create({
    data: {
      nome: "Trampo Bar",
      descricao: "Bar e restaurante com música ao vivo",
      endereco: "Rua Principal, 123 - Boituva, SP",
      telefone: "(15) 99999-9999",
      email: "contato@trampobar.com",
      horario: "Ter-Dom: 18h-2h",
    },
  });

  // Categorias
  const burgers = await prisma.categoria.create({
    data: {
      nome: "Burgers",
      cor: "bg-orange-500",
      estabelecimentoId: estabelecimento.id,
    },
  });

  const porcoes = await prisma.categoria.create({
    data: {
      nome: "Porções",
      cor: "bg-yellow-400",
      estabelecimentoId: estabelecimento.id,
    },
  });

  const drinks = await prisma.categoria.create({
    data: {
      nome: "Drinks",
      cor: "bg-green-400",
      estabelecimentoId: estabelecimento.id,
    },
  });

  const cervejas = await prisma.categoria.create({
    data: {
      nome: "Cervejas",
      cor: "bg-orange-600",
      estabelecimentoId: estabelecimento.id,
    },
  });

  // Produtos - Burgers
  await prisma.produto.createMany({
    data: [
      {
        nome: "Monster Burger",
        descricao: "200g picanha, bacon, cheddar, alface, tomate",
        preco: 43.99,
        destaque: true,
        estabelecimentoId: estabelecimento.id,
        categoriaId: burgers.id,
      },
      {
        nome: "Classic Burger",
        descricao: "150g carne bovina, queijo, alface, tomate",
        preco: 32.9,
        estabelecimentoId: estabelecimento.id,
        categoriaId: burgers.id,
      },
      {
        nome: "Chicken Burger",
        descricao: "Frango empanado, maionese especial, alface",
        preco: 28.9,
        estabelecimentoId: estabelecimento.id,
        categoriaId: burgers.id,
      },
    ],
  });

  // Produtos - Porções
  await prisma.produto.createMany({
    data: [
      {
        nome: "Fritas Supreme",
        descricao: "Batata frita com cheddar e bacon",
        preco: 24.9,
        estabelecimentoId: estabelecimento.id,
        categoriaId: porcoes.id,
      },
      {
        nome: "Onion Rings",
        descricao: "Anéis de cebola empanados (12 unidades)",
        preco: 22.9,
        estabelecimentoId: estabelecimento.id,
        categoriaId: porcoes.id,
      },
      {
        nome: "Chicken Wings",
        descricao: "10 asinhas de frango com molho barbecue",
        preco: 34.9,
        destaque: true,
        estabelecimentoId: estabelecimento.id,
        categoriaId: porcoes.id,
      },
      {
        nome: "Petiscos Variados",
        descricao: "Calabresa, queijo, azeitona e batata",
        preco: 38.9,
        estabelecimentoId: estabelecimento.id,
        categoriaId: porcoes.id,
      },
    ],
  });

  // Produtos - Drinks
  await prisma.produto.createMany({
    data: [
      {
        nome: "Mojito Especial",
        descricao: "Drink refrescante com hortelã",
        preco: 18.0,
        destaque: true,
        estabelecimentoId: estabelecimento.id,
        categoriaId: drinks.id,
        imagemUrl:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      },
      {
        nome: "Caipirinha",
        descricao: "Tradicional com limão",
        preco: 15.0,
        estabelecimentoId: estabelecimento.id,
        categoriaId: drinks.id,
        imagemUrl:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      },
      {
        nome: "Piña Colada",
        descricao: "Abacaxi, coco e rum",
        preco: 22.0,
        estabelecimentoId: estabelecimento.id,
        categoriaId: drinks.id,
        imagemUrl:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      },
      {
        nome: "Margarita",
        descricao: "Tequila, limão e sal",
        preco: 20.0,
        estabelecimentoId: estabelecimento.id,
        categoriaId: drinks.id,
        imagemUrl:
          "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
      },
    ],
  });

  // Produtos - Cervejas
  await prisma.produto.createMany({
    data: [
      {
        nome: "Heineken Long Neck",
        descricao: "330ml gelada",
        preco: 12.0,
        estabelecimentoId: estabelecimento.id,
        categoriaId: cervejas.id,
      },
      {
        nome: "Budweiser Lata",
        descricao: "350ml",
        preco: 10.0,
        estabelecimentoId: estabelecimento.id,
        categoriaId: cervejas.id,
      },
      {
        nome: "Corona Extra",
        descricao: "355ml com limão",
        preco: 14.0,
        estabelecimentoId: estabelecimento.id,
        categoriaId: cervejas.id,
      },
    ],
  });

  // Eventos
  await prisma.evento.createMany({
    data: [
      {
        nome: "Rock Night Live",
        descricao: "Show de rock ao vivo com bandas locais",
        data: new Date("2025-11-15"),
        horario: "21:00h",
        corGradiente: "linear-gradient(to bottom right, #581c87, #9f1239)",
        estabelecimentoId: estabelecimento.id,
      },
      {
        nome: "Samba de Raiz",
        descricao: "Samba ao vivo com os melhores sambistas",
        data: new Date("2025-11-22"),
        horario: "20:00h",
        corGradiente: "linear-gradient(to bottom right, #581c87, #9f1239)",
        estabelecimentoId: estabelecimento.id,
      },
      {
        nome: "Blues Night",
        descricao: "Noite especial de blues",
        data: new Date("2025-11-29"),
        horario: "21:30h",
        corGradiente: "linear-gradient(to bottom right, #581c87, #9f1239)",
        estabelecimentoId: estabelecimento.id,
      },
    ],
  });

  console.log("Seed concluído com sucesso!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
