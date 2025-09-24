import service from "./service-config";

function autenticar(email, senha) {
  return service.post("/login", { email, senha });
}

function salvarToken(token) {
  localStorage.setItem("token", token);
}

function salvarUsuario(usuario) {
  localStorage.setItem("usuario", JSON.stringify(usuario));
}

function obterToken() {
  return localStorage.getItem("token");
}

function obterUsuario() {
  return JSON.parse(localStorage.getItem("usuario"));
}

function sairDoSistema() {
  localStorage.removeItem("token");
  localStorage.removeItem("usuario");
  window.location.href = "/login";
}

export default {
  autenticar,
  salvarToken,
  obterToken,
  salvarUsuario,
  obterUsuario,
  sairDoSistema
};
