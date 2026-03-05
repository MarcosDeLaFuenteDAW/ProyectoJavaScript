
function validarVacios() {
    

    let valido = true;

    let nombre = document.getElementById('nombre').value.trim();
    let apellido1 = document.getElementById("apellido1").value.trim();
    let fecha = document.getElementById("fecha").value;
    let email = document.getElementById("email").value.trim();
    let contrasena = document.getElementById("contrasena").value;
    let contrasena2 = document.getElementById("contrasena2").value;


    if(nombre === ""){
        document.getElementById("errorNombre").textContent="El nombre es obligatorio";
        valido = false;
    }
    
    if(apellido1 === ""){
        document.getElementById("errorApellido1").textContent="El primer apellido es obligatorio";
        valido = false;
    }

    if(fecha === ""){
        document.getElementById("errorFecha").textContent="La fecha es obligatoria";
        valido = false;
    }

    if(email === ""){
        document.getElementById("errorEmail").textContent="El email es obligatorio";
        valido = false;
    }

    if(contrasena === ""){
        document.getElementById("errorContrasena").textContent="La contraseña es obligatoria";
        valido = false;
    }

    if(contrasena2 === ""){
        document.getElementById("errorContrasena2").textContent="Debe repetir la contraseña";
        valido = false;
    }

    return valido;

}

function validarCorreo(){
    let email = document.getElementById('email').value.trim();
    let esturctura = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!esturctura.test(email)){
        document.getElementById("errorEmail").textContent="El formato del E-mail es incorrecto"
    }
    return esturctura.test(email)
}

function validarFecha(){
    let fecha = new Date(document.getElementById("fecha").value);
    let fechaActual = new Date();
    let cumple18 = new Date(fecha);
    cumple18.setFullYear(fecha.getFullYear()+18);

    if (fecha > fechaActual){
         document.getElementById("errorFecha").textContent="La fecha de nacimiento no puede estar en el futuro"
         return false
    }

    else if (cumple18 >= fechaActual) {
         document.getElementById("errorFecha").textContent="Debes de ser mayor de edad para crear una cuenta"
         return false
    }

    return true
}

function validarContrasenas(){
    let contra1 = document.getElementById("contrasena").value;
    let contra2 = document.getElementById("contrasena2").value;

    if (contra1.length < 8) {
        document.getElementById("errorContrasena").textContent="La contraseña debe tener al menos 8 caracteres";
        return false;
    }

    else if (contra1 !== contra2){
        document.getElementById("errorContrasena2").textContent="Las contraseñas no coinciden";
        return false;
    }

    return true
}

function limpiarPantalla(){
    errors = document.getElementsByClassName("error");

        for (let i = 0; i < errors.length; i++) {
        errors[i].textContent = "";
        }
}

function crearCuenta() {

    document.getElementById("mensaje").style.color="red"
    document.body.style.backgroundImage = "url('imagenes/Sin título-1.jpg')";

    limpiarPantalla();

    let check4 = validarContrasenas();
    let check3 = validarFecha();
    let check2 = validarCorreo();
    let check1 = validarVacios();

  

    if (check1 && check2 && check3 & check4){
        
        let nombre = document.getElementById('nombre').value.trim();
        let apellido1 = document.getElementById('apellido1').value.trim();
        let apellido2 = document.getElementById('apellido2').value.trim();
        document.getElementById("mensaje").textContent=`Se ha creado correctamente la cuenta de ${nombre} ${apellido1} ${apellido2}`;
        document.getElementById("mensaje").style.color="white"
        document.body.style.backgroundImage = "url('imagenes/Sin título-2.jpg')";
       
    }
    else {
        document.getElementById("mensaje").textContent="Error al crear la cuenta";
    }

}