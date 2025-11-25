/* ADMIN-AUTH.JS — controle simples de login do admin */

const ADMIN_EMAIL = "admin@qtg.com.br";
const ADMIN_SENHA = "@1234";

function mostrarPainelAdmin() {
    document.getElementById("admin-login-section").style.display = "none";
    document.getElementById("admin-panel").style.display = "block";
}

function mostrarLoginAdmin() {
    document.getElementById("admin-panel").style.display = "none";
    document.getElementById("admin-login-section").style.display = "block";
}

function verificarAdminLogado() {
    const logado = localStorage.getItem("adminLogado") === "true";
    logado ? mostrarPainelAdmin() : mostrarLoginAdmin();
}

document.addEventListener("DOMContentLoaded", () => {

    verificarAdminLogado();

    /* LOGIN */
    const formLogin = document.getElementById("admin-login-form");
    if (formLogin) {
        formLogin.addEventListener("submit", e => {
            e.preventDefault();

            const email = document.getElementById("admin-email").value.trim();
            const senha = document.getElementById("admin-senha").value.trim();

            if (email !== ADMIN_EMAIL || senha !== ADMIN_SENHA) {
                const msg = document.getElementById("admin-login-msg");
                msg.textContent = "Email ou senha incorretos.";

                setTimeout(() => msg.textContent = "", 3000);
                return;
            }

            localStorage.setItem("adminLogado", "true");
            mostrarPainelAdmin();
        });
    }

    /* LOGOUT */
    const btnLogout = document.getElementById("admin-logout");
    if (btnLogout) {
        btnLogout.addEventListener("click", () => {
            localStorage.removeItem("adminLogado");
            location.reload();
        });
    }
});