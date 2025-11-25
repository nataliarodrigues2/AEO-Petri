/* INDEX.JS — página inicial (index.html) */

function carregarIndex() {
  const cRec = document.getElementById("cards-receitas");
  const cCat = document.getElementById("cards-categorias");

  /* receitas populares */
  if (cRec) {
    cRec.innerHTML = [...receitas]
      .sort((a, b) => b.popularidade - a.popularidade)
      .slice(0, 6)
      .map(criarCardReceita)
      .join("");
  }

  /* categorias em destaque */
  if (cCat) {
    const categoriasDestaque = categorias.filter(c => [4, 5, 2].includes(c.id));

    cCat.innerHTML = categoriasDestaque
      .map(c => `<button class="categoria-botao" data-id="${c.id}">${c.nome}</button>`)
      .join("");

    cCat.querySelectorAll("button").forEach(btn =>
      btn.onclick = () =>
        location.href = `receitas.html?categoria=${btn.dataset.id}`
    );
  }
}

document.addEventListener("DOMContentLoaded", carregarIndex);