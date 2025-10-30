import { Usuarios } from "../Models/UsuarioModel.js";
import { consultarLocalStorage, guardarLocalStorage } from "../Helpers/local-storage.js";

export function registrarUsuario() {
  let formulario = document.getElementById("formulario");
  if (!formulario) return;

  formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(formulario);
    let usuario = Object.fromEntries(formData);

    Usuarios.push(usuario);
    guardarLocalStorage("usuarios", Usuarios);

    window.location.href = "inicio.html";
  });
}

let formularioLogin = document.getElementById("formularioLogin");
if (formularioLogin) {
  formularioLogin.addEventListener("submit", (e) => {
    e.preventDefault();

    let formData = new FormData(formularioLogin);
    let usuario = Object.fromEntries(formData);

    let listaUsuarios = consultarLocalStorage("usuarios") || [];

    let auth = listaUsuarios.find(
      (u) => u.correo === usuario.correo && u.contrasena === usuario.contrasena
    );

    if (auth) {
      guardarLocalStorage("usuario", auth);
      window.location.href = "inicio.html";
    } else {
      Swal.fire({
        title: "Error",
        text: "Usuario y/o contraseña incorrectos",
        icon: "error",
      });
    }
  });
}
