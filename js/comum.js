/* COMUM.JS — funções utilitárias, usadas em várias páginas */

/* template HTML de card de receita */

function criarCardReceita(r) {
  return `
    <article class="card-receita">
      <a href="detalhe.html?id=${r.id}" class="link-card">
        <div class="thumb">
          <img src="${r.imagem}" alt="${r.titulo}" onerror="this.src='assets/img/placeholder.png'">
        </div>
        <div class="conteudo-card">
          <h3>${r.titulo}</h3>
          <p class="meta">${pegarCategoriaPorId(r.categoriaId)} • ${r.dificuldade} • ${r.tempo}</p>
        </div>
      </a>
    </article>
  `;
}