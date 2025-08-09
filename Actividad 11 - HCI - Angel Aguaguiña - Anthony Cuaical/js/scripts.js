function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
}

function validarLogin() {
    const usuario = document.getElementById("usuario").value;
    const password = document.getElementById("password").value;
    const usuarioValido = "admin";
    const passwordValido = "1234";
    if (usuario === usuarioValido && password === passwordValido) {
        alert("Inicio de sesión exitoso");
        window.location.href = "dashboard.html";
        return false;
    } else {
        alert("Usuario o contraseña incorrectos.");
        return false;
    }
}

function agregarTarea() {
    const tarea = document.getElementById("nueva-tarea").value;
    if (tarea.trim() !== "") {
        const li = document.createElement("li");
        li.textContent = tarea;
        document.getElementById("lista-tareas").appendChild(li);
        document.getElementById("nueva-tarea").value = "";
    }
}

function actualizarReloj() {
    const ahora = new Date();
    document.getElementById("reloj").textContent = ahora.toLocaleTimeString();
}
setInterval(actualizarReloj, 1000);

function cerrarSesion() {
    alert("Sesión cerrada");
    window.location.href = "login.html";
}