/* USUARIO.JS — lida com login, cadastro e painel do usuário */

/* exibe painel do usuário logado */
function carregarUsuarioLogado() {
  if (!document.querySelector(".pagina-usuario")) return;

  const usuario = JSON.parse(localStorage.getItem("usuarioLogado"));

  if (usuario) {
    document.querySelector(".autenticacao").style.display = "none";

    const painel = document.getElementById("painel-usuario");
    const nomeSpan = document.getElementById("painel-nome");
    const receitasDiv = document.getElementById("painel-receitas");

    painel.style.display = "block";
    nomeSpan.textContent = usuario.nome;

    // receitas fake
    const receitasFake = [
      { titulo: "Bolo de Chocolate", descricao: "Uma receita simples e deliciosa." },
      { titulo: "Pão Caseiro", descricao: "Macio e perfeito para o café da manhã." },
      { titulo: "Panqueca de Banana", descricao: "Rápida, saudável e saborosa." },
      { titulo: "Salada Colorida", descricao: "Refrescante e fácil de preparar." },
      { titulo: "Omelete Rápido", descricao: "Perfeito para um lanche da tarde." }
    ];

    receitasDiv.innerHTML = receitasFake
      .map(r => `
        <article class="card-receita">
          <h3>${r.titulo}</h3>
          <p>${r.descricao}</p>
        </article>
      `)
      .join("");

    document.getElementById("btn-sair").onclick = () => {
      localStorage.removeItem("usuarioLogado");
      location.reload();
    };
  }
}

/* alternância das abas login / cadastro */

function switchTab(activeTabId, inactiveTabId, activeFormId, inactiveFormId) {
  const activeTab = document.getElementById(activeTabId);
  const inactiveTab = document.getElementById(inactiveTabId);
  const activeForm = document.getElementById(activeFormId);
  const inactiveForm = document.getElementById(inactiveFormId);

  if (activeTab && inactiveTab && activeForm && inactiveForm) {
    activeTab.classList.add("active");
    inactiveTab.classList.remove("active");
    activeForm.classList.remove("hidden");
    inactiveForm.classList.add("hidden");
  }
}

/* cadastro */

if (document.getElementById("form-cadastro")) {
  document.getElementById("form-cadastro").addEventListener("submit", e => {
    e.preventDefault();

    const usuario = {
      nome: document.getElementById("cad-nome").value,
      email: document.getElementById("cad-email").value,
      nasc: document.getElementById("cad-nasc").value,
      cep: document.getElementById("cad-cep").value,
      genero: document.getElementById("cad-genero").value,
      senha: document.getElementById("cad-senha").value
    };

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    if (usuarios.some(u => u.email === usuario.email)) {
      document.getElementById("cad-msg").textContent = "E-mail já cadastrado.";
      return;
    }

    usuarios.push(usuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    document.getElementById("cad-msg").textContent = "Cadastro realizado! Faça seu login.";
    document.getElementById("form-cadastro").reset();

    // troca para aba login
    switchTab("tab-login", "tab-cadastro", "form-login", "form-cadastro");
  });
}

/* login */

if (document.getElementById("form-login")) {
  document.getElementById("form-login").addEventListener("submit", e => {
    e.preventDefault();

    const email = document.getElementById("login-email").value;
    const senha = document.getElementById("login-senha").value;

    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const usuario = usuarios.find(u => u.email === email && u.senha === senha);

    if (!usuario) {
      document.getElementById("login-msg").textContent = "Email ou senha inválidos.";
      return;
    }

    localStorage.setItem("usuarioLogado", JSON.stringify(usuario));
    location.reload();
  });
}

/* inicialização da página usuário */
document.addEventListener("DOMContentLoaded", () => {
  carregarUsuarioLogado();

  const tabLogin = document.getElementById("tab-login");
  const tabCadastro = document.getElementById("tab-cadastro");

  if (tabLogin && tabCadastro) {
    tabLogin.addEventListener("click", () => {
      switchTab("tab-login", "tab-cadastro", "form-login", "form-cadastro");
    });

    tabCadastro.addEventListener("click", () => {
      switchTab("tab-cadastro", "tab-login", "form-cadastro", "form-login");
    });
  }
});