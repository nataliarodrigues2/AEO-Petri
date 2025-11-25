/* DETALHE.JS — página detalhe.html */

function carregarDetalhe() {
  if (!document.querySelector(".pagina-detalhe")) return;

  const id = Number(qs.get("id"));
  const receita = receitas.find(r => r.id === id);
  if (!receita) return;

  const chave = `comentarios_${id}`;
  receita.comentarios = JSON.parse(localStorage.getItem(chave)) || [];

  // preencher tela
  document.getElementById("titulo-receita").textContent = receita.titulo;
  document.getElementById("imagem-receita").src = receita.imagem;
  document.getElementById("descricao-receita").textContent = receita.descricao;

  document.getElementById("info-categoria").textContent = pegarCategoriaPorId(receita.categoriaId);
  document.getElementById("info-dificuldade").textContent = receita.dificuldade;
  document.getElementById("info-tempo").textContent = receita.tempo;
  document.getElementById("info-custo").textContent = receita.custo;
  document.getElementById("info-cozinha").textContent = receita.cozinha;

  document.getElementById("lista-ingredientes").innerHTML =
    receita.ingredientes.map(i => typeof i === "string" ? `<li>${i}</li>` : `<li>${i.quantidade} ${i.medida} de ${i.item}</li>`).join("");

  document.getElementById("lista-preparo").innerHTML =
    receita.preparo.map(p => `<li>${p}</li>`).join("");

  document.getElementById("lista-utensilios").innerHTML =
    receita.utensilios.map(u => `<li>${u}</li>`).join("");

  renderizarComentarios(id, receita.comentarios);

  document.getElementById("form-comentario").addEventListener("submit", e => {
    e.preventDefault();

    const nota = Number(document.getElementById("nota").value);
    const texto = document.getElementById("comentario").value.trim();
    if (!texto || nota < 0 || nota > 5) return;

    receita.comentarios.push({ nota: Number(nota), texto });
    localStorage.setItem(chave, JSON.stringify(receita.comentarios));

    renderizarComentarios(id, receita.comentarios);

    document.getElementById("nota").value = "";
    document.getElementById("comentario").value = "";
  });
}

function renderizarComentarios(id, lista) {
  const area = document.getElementById("area-comentarios");
  const media = lista.length
    ? (lista.reduce((acc, c) => acc + c.nota, 0) / lista.length).toFixed(1)
    : 0;

  document.getElementById("media-notas").textContent = media;

  area.innerHTML = lista.length
    ? lista.map(c => `<p>⭐ ${c.nota} — ${c.texto}</p>`).join("")
    : "<p>Sem comentários ainda.</p>";
}

document.addEventListener("DOMContentLoaded", carregarDetalhe);
