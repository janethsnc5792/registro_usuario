function registrar() {
    // 1. Obtener los valores de los inputs
    let nombre = document.getElementById("nombre").value;
    let paterno = document.getElementById("paterno").value;
    let materno = document.getElementById("materno").value;
    let telefono = document.getElementById("telefono").value;
    let direccion = document.getElementById("direccion").value;
    let correo = document.getElementById("correo").value;

    // 2. Mostrar los datos en los párrafos correspondientes
    document.getElementById("resultadoNombre").innerText = "Nombre: " + nombre;
    document.getElementById("resultadoApellidoPaterno").innerText = "Apellido paterno: " + paterno;
    document.getElementById("resultadoApellidoMaterno").innerText = "Apellido materno: " + materno;
    document.getElementById("resultadoTelefono").innerText = "Teléfono: " + telefono;
    document.getElementById("resultadoDireccion").innerText = "Dirección: " + direccion;
    document.getElementById("resultadoCorreo").innerText = "Correo electrónico: " + correo;
}
