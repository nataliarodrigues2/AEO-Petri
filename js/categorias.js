/* CATEGORIAS.JS — lista fixa de categorias */

const categorias = [
  { id: 1, nome: "Bolos e Tortas" },
  { id: 2, nome: "Massas" },
  { id: 3, nome: "Lanches" },
  { id: 4, nome: "Fit e Saudável" },
  { id: 5, nome: "Sobremesas" }
];

/* retorna o nome da categoria pelo ID */
function pegarCategoriaPorId(id) {
  const categoria = categorias.find(c => c.id === Number(id));
  return categoria ? categoria.nome : "Categoria Desconhecida";
}