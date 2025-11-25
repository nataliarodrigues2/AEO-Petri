/* RECEITAS.JS */

function popularSelect(id, lista, label = "nome") {
    const sel = document.getElementById(id);
    if (!sel) return;

    const options = [`<option value="">Todas</option>`].concat(
        lista.map(item => {
            const valor = item.id !== undefined ? item.id : item;
            const texto = item[label] !== undefined ? item[label] : item;
            return `<option value="${valor}">${texto}</option>`;
        })
    ).join("");

    sel.innerHTML = options;
}

function filtrarReceitas() {
    const cat = Number(document.getElementById("filtro-categoria")?.value || 0);
    const dif = (document.getElementById("filtro-dificuldade")?.value || "").trim().toLowerCase();
    const ref = Number(document.getElementById("filtro-refeicao")?.value || 0);

    const filtradas = receitas.filter(r => {
        const rDif = r.dificuldade ? r.dificuldade.toLowerCase() : "";
        const rRef = Array.isArray(r.refeicaoId) ? r.refeicaoId : [r.refeicaoId]; // 🔥 garante array

        const passaRefeicao = !ref || rRef.includes(ref);

        return (!cat || r.categoriaId === cat) &&
            (!dif || rDif === dif) &&
            passaRefeicao;
    });

    renderizarLista(filtradas);
}

function renderizarLista(lista) {
    const cont = document.getElementById("container-receitas");
    const msg = document.getElementById("mensagem-sem-resultados");
    if (!cont) return;

    if (!lista.length) {
        cont.innerHTML = "";
        if (msg) msg.style.display = "block";
        return;
    }

    if (msg) msg.style.display = "none";

    const fragment = document.createDocumentFragment();
    lista.forEach(r => {
        const div = document.createElement("div");
        div.innerHTML = criarCardReceita(r);
        fragment.appendChild(div.firstElementChild);
    });

    cont.innerHTML = "";
    cont.appendChild(fragment);
}

function carregarReceitas() {
    const cont = document.getElementById("container-receitas");
    const selCat = document.getElementById("filtro-categoria");
    const selDif = document.getElementById("filtro-dificuldade");
    const selRef = document.getElementById("filtro-refeicao");

    if (!cont && !selCat && !selDif && !selRef) return;

    // preencher selects
    if (selRef) popularSelect("filtro-refeicao", refeicoes, "nome");
    if (selCat) popularSelect("filtro-categoria", categorias);
    if (selDif) popularSelect("filtro-dificuldade",
        [...new Set(receitas.map(r => r.dificuldade))]
    );

    // aplicar categoria vinda da URL
    if (qs.get("categoria") && selCat)
        selCat.value = Number(qs.get("categoria"));

    filtrarReceitas();

    // botões
    document.getElementById("btn-aplicar")?.addEventListener("click", filtrarReceitas);

    document.getElementById("btn-limpar")?.addEventListener("click", () => {
        ["filtro-categoria", "filtro-dificuldade", "filtro-refeicao"]
            .forEach(id => {
                const s = document.getElementById(id);
                if (s) s.selectedIndex = 0;
            });

        filtrarReceitas();
    });
}

document.addEventListener("DOMContentLoaded", carregarReceitas);