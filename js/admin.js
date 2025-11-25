/* ADMIN.JS — página de administração */

function carregarLista(chave) {
  return JSON.parse(localStorage.getItem(chave)) || [];
}

function salvarLista(chave, lista) {
  localStorage.setItem(chave, JSON.stringify(lista));
}

/* CATEGORIAS */

function atualizarCategorias() {
  const lista = carregarLista("categoriasAdmin");
  const div = document.getElementById("lista-categorias");
  if (!div) return;

  if (!lista.length) {
    div.innerHTML = "<br><p>Nenhuma categoria cadastrada.</p>";
    return;
  }

  div.innerHTML = lista.map(cat => `
    <div class="item-admin">
      <span>${cat.nome}</span>
      <div>
        <button onclick="editarCategoria(${cat.id})" class="btn-icon" title="Editar">
          <img src="assets/img/iconeedit.svg" alt="Editar Categoria">
        </button>
        <button onclick="excluirCategoria(${cat.id})" class="btn-icon" title="Excluir">
          <img src="assets/img/iconeexcluir.svg" alt="Excluir Categoria" class="btn-excluir">
        </button>
      </div>
    </div>
  `).join("");
}

function salvarCategoria(e) {
  e.preventDefault();

  let lista = carregarLista("categoriasAdmin");
  const idEditar = document.getElementById("cat-id-editar").value;
  const nome = document.getElementById("cat-nome").value.trim();

  if (!nome) return;

  if (idEditar) {
    const cat = lista.find(c => c.id == idEditar);
    if (cat) cat.nome = nome;
  } else {
    lista.push({ id: Date.now(), nome });
  }

  salvarLista("categoriasAdmin", lista);

  document.getElementById("form-categoria").reset();
  document.getElementById("cat-id-editar").value = "";

  atualizarCategorias();
}

function editarCategoria(id) {
  const lista = carregarLista("categoriasAdmin");
  const cat = lista.find(c => c.id === id);
  if (!cat) return;

  document.getElementById("cat-id-editar").value = cat.id;
  document.getElementById("cat-nome").value = cat.nome;
}

function excluirCategoria(id) {
  let lista = carregarLista("categoriasAdmin");
  lista = lista.filter(c => c.id !== id);
  salvarLista("categoriasAdmin", lista);
  atualizarCategorias();
}

/* INGREDIENTES */

function atualizarIngredientes() {
  const lista = carregarLista("ingredientesAdmin");
  const div = document.getElementById("lista-ingredientes-admin");
  if (!div) return;

  if (!lista.length) {
    div.innerHTML = "<br><p>Nenhum ingrediente cadastrado.</p>";
    return;
  }

  div.innerHTML = lista.map(ing => `
    <div class="item-admin">
      <span>${ing.nome}</span>
      <div>
        <button onclick="editarIngrediente(${ing.id})" class="btn-icon" title="Editar">
          <img src="assets/img/iconeedit.svg" alt="Editar Ingrediente">
        </button>
        <button onclick="excluirIngrediente(${ing.id})" class="btn-icon" title="Excluir">
          <img src="assets/img/iconeexcluir.svg" alt="Excluir Ingrediente" class="btn-excluir">
        </button>
      </div>
    </div>
  `).join("");
}

function salvarIngrediente(e) {
  e.preventDefault();

  let lista = carregarLista("ingredientesAdmin");
  const idEditar = document.getElementById("ing-id-editar").value;
  const nome = document.getElementById("ing-nome").value.trim();

  if (!nome) return;

  if (idEditar) {
    const ing = lista.find(i => i.id == idEditar);
    if (ing) ing.nome = nome;
  } else {
    lista.push({ id: Date.now(), nome });
  }

  salvarLista("ingredientesAdmin", lista);

  document.getElementById("form-ingrediente").reset();
  document.getElementById("ing-id-editar").value = "";

  atualizarIngredientes();
}

function editarIngrediente(id) {
  const lista = carregarLista("ingredientesAdmin");
  const ing = lista.find(i => i.id === id);
  if (!ing) return;

  document.getElementById("ing-id-editar").value = ing.id;
  document.getElementById("ing-nome").value = ing.nome;
}

function excluirIngrediente(id) {
  let lista = carregarLista("ingredientesAdmin");
  lista = lista.filter(i => i.id !== id);
  salvarLista("ingredientesAdmin", lista);
  atualizarIngredientes();
}

/* UTENSÍLIOS */

function atualizarUtensilios() {
  const lista = carregarLista("utensiliosAdmin");
  const div = document.getElementById("lista-utensilios-admin");
  if (!div) return;

  if (!lista.length) {
    div.innerHTML = "<br><p>Nenhum utensílio cadastrado.</p>";
    return;
  }

  div.innerHTML = lista.map(ut => `
    <div class="item-admin">
      <span>${ut.nome}</span>
      <div>
        <button onclick="editarUtensilio(${ut.id})" class="btn-icon" title="Editar">
          <img src="assets/img/iconeedit.svg" alt="Editar Utensílio">
        </button>
        <button onclick="excluirUtensilio(${ut.id})" class="btn-icon" title="Excluir">
          <img src="assets/img/iconeexcluir.svg" alt="Excluir Utensílio" class="btn-excluir">
        </button>
      </div>
    </div>
  `).join("");
}

function salvarUtensilio(e) {
  e.preventDefault();

  let lista = carregarLista("utensiliosAdmin");
  const idEditar = document.getElementById("ut-id-editar").value;
  const nome = document.getElementById("ut-nome").value.trim();

  if (!nome) return;

  if (idEditar) {
    const ut = lista.find(u => u.id == idEditar);
    if (ut) ut.nome = nome;
  } else {
    lista.push({ id: Date.now(), nome });
  }

  salvarLista("utensiliosAdmin", lista);

  document.getElementById("form-utensilio").reset();
  document.getElementById("ut-id-editar").value = "";

  atualizarUtensilios();
}

function editarUtensilio(id) {
  const lista = carregarLista("utensiliosAdmin");
  const ut = lista.find(u => u.id === id);
  if (!ut) return;

  document.getElementById("ut-id-editar").value = ut.id;
  document.getElementById("ut-nome").value = ut.nome;
}

function excluirUtensilio(id) {
  let lista = carregarLista("utensiliosAdmin");
  lista = lista.filter(u => u.id !== id);
  salvarLista("utensiliosAdmin", lista);
  atualizarUtensilios();
}

/* DIFICULDADES */

function atualizarDificuldades() {
  const lista = carregarLista("dificuldadesAdmin");
  const div = document.getElementById("lista-dificuldades-admin");
  if (!div) return;

  if (!lista.length) {
    div.innerHTML = "<br><p>Nenhuma dificuldade cadastrada.</p>";
    return;
  }

  div.innerHTML = lista.map(df => `
    <div class="item-admin">
      <span>${df.nome}</span>
      <div>
        <button onclick="editarDificuldade(${df.id})" class="btn-icon" title="Editar">
          <img src="assets/img/iconeedit.svg" alt="Editar Dificuldade">
        </button>
        <button onclick="excluirDificuldade(${df.id})" class="btn-icon" title="Excluir">
          <img src="assets/img/iconeexcluir.svg" alt="Excluir Dificuldade" class="btn-excluir">
        </button>
      </div>
    </div>
  `).join("");
}

function salvarDificuldade(e) {
  e.preventDefault();

  let lista = carregarLista("dificuldadesAdmin");
  const idEditar = document.getElementById("df-id-editar").value;
  const nome = document.getElementById("df-nome").value.trim();

  if (!nome) return;

  if (idEditar) {
    const df = lista.find(d => d.id == idEditar);
    if (df) df.nome = nome;
  } else {
    lista.push({ id: Date.now(), nome });
  }

  salvarLista("dificuldadesAdmin", lista);

  document.getElementById("form-dificuldade").reset();
  document.getElementById("df-id-editar").value = "";

  atualizarDificuldades();
}

function editarDificuldade(id) {
  const lista = carregarLista("dificuldadesAdmin");
  const df = lista.find(d => d.id === id);
  if (!df) return;

  document.getElementById("df-id-editar").value = df.id;
  document.getElementById("df-nome").value = df.nome;
}

function excluirDificuldade(id) {
  let lista = carregarLista("dificuldadesAdmin");
  lista = lista.filter(d => d.id !== id);
  salvarLista("dificuldadesAdmin", lista);
  atualizarDificuldades();
}

/* TABS */

function configurarTabs() {
  const botoes = document.querySelectorAll(".tab-btn");

  botoes.forEach(btn => {
    btn.addEventListener("click", () => {

      const atual = document.querySelector(".tab-btn.active");
      if (atual) atual.classList.remove("active");

      btn.classList.add("active");

      const atualSec = document.querySelector(".tab-section.active");
      if (atualSec) atualSec.classList.remove("active");

      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });
}

/* INIT */

document.addEventListener("DOMContentLoaded", () => {
  if (!document.querySelector(".pagina-admin")) return;

  configurarTabs();

  atualizarCategorias();
  atualizarIngredientes();
  atualizarUtensilios();
  atualizarDificuldades();

  document.getElementById("form-categoria").addEventListener("submit", salvarCategoria);
  document.getElementById("form-ingrediente").addEventListener("submit", salvarIngrediente);
  document.getElementById("form-utensilio").addEventListener("submit", salvarUtensilio);
  document.getElementById("form-dificuldade").addEventListener("submit", salvarDificuldade);
});