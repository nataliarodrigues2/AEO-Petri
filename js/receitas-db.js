/* RECEITAS-DB.JS */
const receitas = [

  /* ==============================
        BOLOS E TORTAS (1)
  =============================== */

  {
    id: 1,
    titulo: "Bolo de Cenoura",
    categoriaId: 1,
    refeicaoId: [1, 4, 5],
    dificuldade: "Fácil",
    tempo: "40 min",
    imagem: "assets/img/bolocenoura.jpg",
    popularidade: 95,
    custo: "Baixo",
    cozinha: "Brasileira",
    descricao: "Um bolo clássico, fofinho e coberto com chocolate. Perfeito para o café da tarde.",
    ingredientes: [
      "3 cenouras médias",
      "3 ovos",
      "1 xícara de óleo",
      "2 xícaras de açúcar",
      "2 xícaras de farinha de trigo",
      "1 colher de sopa de fermento",
      "1 xícara de chocolate em pó para a cobertura"
    ],
    preparo: [
      "Bata no liquidificador as cenouras, ovos e óleo.",
      "Misture o creme com açúcar e farinha.",
      "Adicione o fermento e mexa levemente.",
      "Asse em forno médio por 40 minutos.",
      "Cubra com chocolate derretido."
    ],
    utensilios: ["Liquidificador", "Tigela", "Forma", "Forno"]
  },

  {
    id: 2,
    titulo: "Bolo Red Velvet",
    categoriaId: 1,
    refeicaoId: [1, 4, 5],
    dificuldade: "Média",
    tempo: "60 min",
    imagem: "assets/img/redvelvet.jpg",
    popularidade: 92,
    custo: "Médio",
    cozinha: "Americana",
    descricao: "Um bolo macio e aveludado com sabor leve de cacau e cor vibrante.",
    ingredientes: [
      "2 xícaras de farinha",
      "2 ovos",
      "1 xícara de açúcar",
      "1/2 xícara de manteiga",
      "Corante vermelho",
      "1 colher de cacau",
      "1 xícara de buttermilk"
    ],
    preparo: [
      "Misture manteiga e açúcar.",
      "Adicione ovos, cacau e corante.",
      "Incorpore farinha e buttermilk.",
      "Asse por 45 minutos.",
      "Finalize com cobertura de cream cheese."
    ],
    utensilios: ["Batedeira", "Tigela", "Forma", "Forno"]
  },

  {
    id: 3,
    titulo: "Torta de Limão",
    categoriaId: 1,
    refeicaoId: [4, 5],
    dificuldade: "Média",
    tempo: "50 min",
    imagem: "assets/img/tortalimao.jpg",
    popularidade: 94,
    custo: "Médio",
    cozinha: "Brasileira",
    descricao: "Uma torta refrescante com creme azedinho e cobertura de merengue.",
    ingredientes: [
      "1 pacote de bolacha maisena",
      "4 colheres de manteiga",
      "1 lata de leite condensado",
      "Suco de 3 limões",
      "Raspas de limão",
      "3 claras",
      "3 colheres de açúcar"
    ],
    preparo: [
      "Triture a bolacha e misture com manteiga.",
      "Forre a forma e asse por 10 minutos.",
      "Misture leite condensado com suco de limão.",
      "Coloque o creme sobre a massa.",
      "Bata claras com açúcar e cubra a torta.",
      "Asse até dourar."
    ],
    utensilios: ["Liquidificador", "Tigela", "Forma", "Forno"]
  },

  {
    id: 4,
    titulo: "Cheesecake de Frutas Vermelhas",
    categoriaId: 1,
    refeicaoId: [4, 5],
    dificuldade: "Difícil",
    tempo: "90 min",
    imagem: "assets/img/cheesecake.jpg",
    popularidade: 91,
    custo: "Alto",
    cozinha: "Americana",
    descricao: "Cheesecake cremoso com calda de frutas vermelhas frescas.",
    ingredientes: [
      "200g de biscoito maisena",
      "100g de manteiga",
      "400g de cream cheese",
      "1 lata de leite condensado",
      "3 ovos",
      "Geleia de frutas vermelhas"
    ],
    preparo: [
      "Misture biscoito e manteiga para a base.",
      "Bata cream cheese, ovos e leite condensado.",
      "Coloque na forma e asse em banho-maria.",
      "Finalize com geleia."
    ],
    utensilios: ["Processador", "Tigela", "Forma", "Forno"]
  },

  {
    id: 5,
    titulo: "Cookies Americanos",
    categoriaId: 5,
    refeicaoId: [1, 4, 5],
    dificuldade: "Fácil",
    tempo: "25 min",
    imagem: "assets/img/cookie.jpg",
    popularidade: 89,
    custo: "Baixo",
    cozinha: "Americana",
    descricao: "Cookies crocantes por fora e macios por dentro, estilo americano.",
    ingredientes: [
      "2 xícaras de farinha",
      "1 ovo",
      "1 xícara de açúcar",
      "1/2 xícara de manteiga",
      "Gotas de chocolate"
    ],
    preparo: [
      "Misture manteiga e açúcar.",
      "Adicione o ovo e mexa.",
      "Incorpore a farinha.",
      "Misture as gotas de chocolate.",
      "Asse por 15 minutos."
    ],
    utensilios: ["Tigela", "Colher", "Assadeira", "Forno"]
  },

  /* ==============================
             MASSAS (2)
  =============================== */

  {
    id: 6,
    titulo: "Macarrão ao Alho e Óleo",
    categoriaId: 2,
    refeicaoId: [2, 3],
    dificuldade: "Fácil",
    tempo: "20 min",
    imagem: "assets/img/macarrao.jpg",
    popularidade: 88,
    custo: "Baixo",
    cozinha: "Italiana",
    descricao: "Um clássico simples e saboroso, perfeito para refeições rápidas.",
    ingredientes: [
      "200g de macarrão",
      "4 dentes de alho",
      "Azeite",
      "Sal",
      "Pimenta"
    ],
    preparo: [
      "Cozinhe o macarrão.",
      "Doure o alho no azeite.",
      "Misture tudo e tempere."
    ],
    utensilios: ["Panela", "Frigideira", "Escorredor"]
  },

  {
    id: 7,
    titulo: "Espaguete à Bolonhesa",
    categoriaId: 2,
    refeicaoId: [2, 3],
    dificuldade: "Média",
    tempo: "45 min",
    imagem: "assets/img/bolonhesa.jpg",
    popularidade: 90,
    custo: "Médio",
    cozinha: "Italiana",
    descricao: "O clássico molho bolonhesa com carne moída e tomates.",
    ingredientes: [
      "300g de espaguete",
      "300g de carne moída",
      "Molho de tomate",
      "Cebola",
      "Alho",
      "Sal"
    ],
    preparo: [
      "Cozinhe o macarrão.",
      "Refogue cebola e alho, adicione a carne.",
      "Coloque o molho e cozinhe.",
      "Misture tudo."
    ],
    utensilios: ["Panela", "Frigideira"]
  },

  {
    id: 8,
    titulo: "Panqueca de Carne",
    categoriaId: 2,
    refeicaoId: [2, 3, 4],
    dificuldade: "Média",
    tempo: "50 min",
    imagem: "assets/img/panqueca.jpg",
    popularidade: 87,
    custo: "Médio",
    cozinha: "Brasileira",
    descricao: "Panquecas recheadas com carne moída e gratinadas com molho.",
    ingredientes: [
      "2 xícaras de farinha",
      "2 ovos",
      "2 xícaras de leite",
      "Carne moída",
      "Molho de tomate"
    ],
    preparo: [
      "Bata os ingredientes da massa.",
      "Faça os discos na frigideira.",
      "Recheie com carne.",
      "Cubra com molho e leve ao forno."
    ],
    utensilios: ["Liquidificador", "Frigideira", "Forma", "Forno"]
  },

  /* ==============================
              LANCHES (3)
  =============================== */

  {
    id: 9,
    titulo: "Hambúrguer Caseiro",
    categoriaId: 3,
    refeicaoId: [2, 3, 4],
    dificuldade: "Fácil",
    tempo: "30 min",
    imagem: "assets/img/hamburguer.jpg",
    popularidade: 93,
    custo: "Médio",
    cozinha: "Americana",
    descricao: "Hambúrguer suculento feito com carne moída temperada.",
    ingredientes: [
      "300g de carne moída",
      "Sal",
      "Pimenta",
      "Pão de hambúrguer",
      "Queijo"
    ],
    preparo: [
      "Molde a carne em discos.",
      "Grelhe na frigideira.",
      "Monte o lanche."
    ],
    utensilios: ["Tigela", "Frigideira"]
  },

  {
    id: 10,
    titulo: "Batata Rústica Crocante",
    categoriaId: 3,
    refeicaoId: [4],
    dificuldade: "Fácil",
    tempo: "35 min",
    imagem: "assets/img/batata.jpg",
    popularidade: 91,
    custo: "Baixo",
    cozinha: "Americana",
    descricao: "Batatas assadas com casca, tempero e textura super crocante.",
    ingredientes: [
      "4 batatas",
      "Azeite",
      "Paprica",
      "Sal",
      "Alecrim"
    ],
    preparo: [
      "Corte as batatas em gomos.",
      "Tempere e misture.",
      "Asse até dourar."
    ],
    utensilios: ["Assadeira", "Forno"]
  },

  /* ==============================
            SOBREMESAS (5)
  =============================== */

  {
    id: 11,
    titulo: "Mousse de Maracujá",
    categoriaId: 5,
    refeicaoId: [5],
    dificuldade: "Fácil",
    tempo: "20 min",
    imagem: "assets/img/mousse.jpg",
    popularidade: 90,
    custo: "Baixo",
    cozinha: "Brasileira",
    descricao: "Mousse cremoso e refrescante com sabor marcante de maracujá.",
    ingredientes: [
      "1 lata de leite condensado",
      "1 lata de creme de leite",
      "Suco de 2 maracujás"
    ],
    preparo: [
      "Bata tudo no liquidificador.",
      "Leve à geladeira por 3 horas."
    ],
    utensilios: ["Liquidificador", "Tigela"]
  },

  {
    id: 12,
    titulo: "Bombom de Uva",
    categoriaId: 5,
    refeicaoId: [5],
    dificuldade: "Fácil",
    tempo: "30 min",
    imagem: "assets/img/bombom.jpg",
    popularidade: 88,
    custo: "Baixo",
    cozinha: "Brasileira",
    descricao: "Docinhos gelados com uva, creme e chocolate derretido.",
    ingredientes: [
      "Uvas verdes",
      "1 lata de leite condensado",
      "1 colher de manteiga",
      "Chocolate derretido"
    ],
    preparo: [
      "Faça um brigadeiro branco.",
      "Envolva as uvas.",
      "Cubra com chocolate."
    ],
    utensilios: ["Panela", "Colher"]
  },

  /* ==============================
          FIT E SAUDÁVEL (4)
  =============================== */

  {
    id: 13,
    titulo: "Omelete Proteico",
    categoriaId: 4,
    refeicaoId: [1, 2, 3, 4],
    dificuldade: "Fácil",
    tempo: "10 min",
    imagem: "assets/img/omelete.jpg",
    popularidade: 85,
    custo: "Baixo",
    cozinha: "Brasileira",
    descricao: "Omelete rápido, leve e rico em proteínas.",
    ingredientes: [
      "3 ovos",
      "Sal",
      "Pimenta",
      "Queijo",
      "Tomate"
    ],
    preparo: [
      "Bata os ovos.",
      "Adicione recheio.",
      "Cozinhe dos dois lados."
    ],
    utensilios: ["Tigela", "Frigideira"]
  },

  {
    id: 14,
    titulo: "Panqueca Fit de Banana",
    categoriaId: 4,
    refeicaoId: [1, 4],
    dificuldade: "Fácil",
    tempo: "12 min",
    imagem: "assets/img/panqbanana.jpg",
    popularidade: 86,
    custo: "Baixo",
    cozinha: "Brasileira",
    descricao: "Panqueca saudável feita com banana e aveia.",
    ingredientes: [
      "1 banana",
      "1 ovo",
      "2 colheres de aveia"
    ],
    preparo: [
      "Amasse a banana.",
      "Misture com ovo e aveia.",
      "Asse na frigideira."
    ],
    utensilios: ["Tigela", "Frigideira"]
  },

  {
    id: 15,
    titulo: "Smoothie de Morango",
    categoriaId: 4,
    refeicaoId: [1, 4, 5],
    dificuldade: "Fácil",
    tempo: "5 min",
    imagem: "assets/img/smoothie.jpg",
    popularidade: 90,
    custo: "Baixo",
    cozinha: "Americana",
    descricao: "Bebida cremosa e refrescante com morangos e iogurte.",
    ingredientes: [
      "1 copo de iogurte",
      "6 morangos",
      "Mel a gosto"
    ],
    preparo: [
      "Bata tudo no liquidificador."
    ],
    utensilios: ["Liquidificador"]
  }

];
