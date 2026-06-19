let sistema = new Sistema;
sistema.precargaDeDatos();

document.querySelector("#btnRegistroCliente").addEventListener("click", registroUsuario);
document.querySelector("#btnRedirectInicio").addEventListener("click", redireccionInicio);
document.querySelector("#btnInicioSesion").addEventListener("click", inicioSesion);
document.querySelector("#btnRedirectRegistro").addEventListener("click", redireccionRegistro);
document.querySelector("#btnAgregarConciertos").addEventListener("click", agregarConcierto);
document.querySelector("#selectImg").addEventListener("change", elegirFoto);
document.querySelector("#btnReservaDeEntradas").addEventListener("click", reservaDeEntradas);
document.querySelector("#btnReservaDeEntradasOferta").addEventListener("click", reservaDeEntradasConOferta);
document.querySelector("#btnModificarCupos").addEventListener("click", botonModificarCuposAdmin);
document.querySelector("#slcModificarCupos").addEventListener("change", parrafoObtenerCuposDisponiblesParaModificarAdmin);
document.querySelector("#selectReservaDeEntradas").addEventListener("change", parrafoCuposDisponiblesParaCliente);
document.querySelector("#slcConciertoOfertaCliente").addEventListener("change", parrafoCuposDisponiblesParaConciertoEnOfertaCliente);
document.querySelector("#btnLogoutCliente").addEventListener("click", logout);
document.querySelector("#btnLogoutAdmin").addEventListener("click", logout);

ocultarSection()
mostrarSeccion("sectionInicio");

/* EVENTO DE BOTONES COMUNES */
function registroUsuario() {
    let form = document.querySelector("#formRegistroUsuario")
    if (form.reportValidity()) {

        let nombre = document.querySelector("#txtClienteNombre").value;
        let apellido = document.querySelector("#txtClienteApellido").value;
        let nombreUsuario = document.querySelector("#txtClienteNombreDeUsuario").value;
        let contrasenia = document.querySelector("#txtClienteContrasenia").value;

        if (!contraseniaValida(contrasenia)) {
            alert("La contraseña debe tener minimo 5 caracteres, una mayuscula, una minuscula y un numero")
            return;
        } else if (sistema.existeNombre(nombreUsuario)) {
            alert("Ya existe el nombre de usuario")
            return;
        } else {
            sistema.agregarUsuario(nombre, apellido, nombreUsuario, contrasenia);
            form.reset()
            alert("Usuario registrado correctamente")

        }
    }
}



function inicioSesion() {
    let form = document.querySelector("#formInicioSesion")

    if (form.reportValidity()) {
        let nombreUsuario = document.querySelector("#txtNombreDeUsuario").value
        let contrasenia = document.querySelector("#txtInicioSesionContrasenia").value;

        if (sistema.realizarLoginAdministrador(nombreUsuario, contrasenia)) {
            mostrarSeccion("sectionAdmin");
            actualizarSectionAdministrador()
            form.reset()

        } else if (sistema.realizarLoginCliente(nombreUsuario, contrasenia)) {
            mostrarSeccion("sectionCliente");
            actualizarSectionCliente()
            form.reset()
        } else {
            alert("Datos incorrectos")
        }
    }
}


function reservaDeEntradas() {
    let form = document.querySelector("#formReservaDeEntradas")

    if (form.reportValidity()) {
        let idConcierto = document.querySelector("#selectReservaDeEntradas").value;
        let cantidadEntradas = Number(document.querySelector("#nCantidadEntradasAReservar").value);

        if (cantidadEntradas <= 0) {
            alert("La cantidad de entradas deben ser mayores a 0")

        } else if (sistema.existeReserva(idConcierto)) {
            alert("Ya existe una reserva de este concierto.")
        } else if (sistema.realizarReserva(idConcierto, cantidadEntradas)) {
            alert("Reserva realizada correctamente. Esperando aprobacion")
            form.reset();
            actualizarSectionCliente();
            actualizarSectionAdministrador()
        }
    }
}


function reservaDeEntradasConOferta() {
    let form = document.querySelector("#formReservaDeEntradasOfrta")

    if (form.reportValidity()) {
        let idConcierto = document.querySelector("#slcConciertoOfertaCliente").value;
        let cantidadEntradas = Number(document.querySelector("#nCantidadEntradasAReservarOferta").value);

        if (cantidadEntradas <= 0) {
            alert("La cantidad de entradas deben ser mayores a 0")
        } else if (sistema.existeReserva(idConcierto)) {
            alert("Ya existe una reserva de este concierto.")
        } else if (sistema.realizarReserva(idConcierto, cantidadEntradas)) {
            alert("Reserva realizada correctamente. Esperando aprobacion")

            form.reset();
            actualizarSectionCliente();
            actualizarSectionAdministrador
        }
    }

}

function elegirFoto() {
    let ruta = document.querySelector("#selectImg").value;
    document.querySelector("#imgEjemplo").src = ruta
}

function agregarConcierto() {
    let form = document.querySelector("#formAgregarConciertos")

    if (form.reportValidity()) {
        let nombreConcierto = document.querySelector("#txtNombreConcierto").value;
        let nombreArtista = document.querySelector("#txtNombreArtista").value;
        let precio = Number(document.querySelector("#nConciertoPrecio").value);
        let descripcion = document.querySelector("#txtDescripcion").value;
        let foto = document.querySelector("#selectImg").value;
        let cuposDisponibles = Number(document.querySelector("#nCuposDispo").value);
        let oferta = document.querySelector("#radioSi").checked;

        if (sistema.existeNombreConcierto(nombreConcierto)) {
            alert("Ya existe ese concierto")
            return;
        } else if (isNaN(precio) || isNaN(cuposDisponibles) || precio <= 0 || cuposDisponibles <= 0) {
            alert("El precio y los cupos disponibles deben ser mayores a 0")
            return;
        } else {
            sistema.agregarConcierto(nombreConcierto, nombreArtista, precio, descripcion, foto, cuposDisponibles, oferta, true);
            form.reset()
            actualizarSectionAdministrador()
            alert("Concierto agregado correctamente")
        }
    }
}



function botonModificarCuposAdmin() {
    let form = document.querySelector("#formModificarCupos")
    if (form.reportValidity()) {
        let cuposNuevos = Number(document.querySelector("#cuposNuevos").value);
        let idConciertoParaModificar = document.querySelector("#slcModificarCupos").value;
        if (cuposNuevos >= 0) {
            sistema.modificarCupos(idConciertoParaModificar, cuposNuevos);
            alert(`${cuposNuevos} cupos agregados correctamente`)
            actualizarSectionAdministrador()
        }

    }
}

/* ---------------------------------------- */


function redireccionInicio() {
    mostrarSeccion("sectionInicio");
}

function redireccionRegistro() {
    mostrarSeccion("sectionRegistro");
}


function actualizarSectionCliente() {
    actualizarTablaConciertosCliente()
    actualizarTablaConciertosReservadosCliente()
    actualizarTablaConciertosEnOfertaCliente()
    actualizarSelectConciertoEnOfertaCliente()
    actualizarSelectReservaDeEntradas()
    parrafoCuposDisponiblesParaCliente()
    actualizarSelectConciertoEnOfertaCliente()
    parrafoCuposDisponiblesParaConciertoEnOfertaCliente()
    parrafoSaldoCliente()
    parrafoMontoFinalCliente()
}

function actualizarSectionAdministrador() {
    actualizarTablaConciertosEnOfertaAdmin();
    actualizarSelectConciertosConCupos()
    actualizarTablaConciertosAActivarOPausarAdmin()
    actualizarTablaConciertosEnOfertaAdmin()
    actualizarTablaConciertosPendientesAdmin()
    parrafoObtenerCuposDisponiblesParaModificarAdmin()
    actualizarTablaConciertosEntradasCanceladas()
    actualizarTablaConciertosEntradasAprobadas()
    actualizarTablaInformeGanancias()
    parrafoInformeGananciasAdmin()
}

/* -------------------CARGA DE SELECTS------------------------ */

function actualizarSelectReservaDeEntradas() {
    let lista = sistema.obtenerConciertosActivos(); /* sistema.obtenerConciertosSinOferta (consultar si esto se puede hacer para optimizar la) */
    let texto = "";
    for (let i = 0; i < lista.length; i++) {
        let obj = lista[i];
        texto += `<option value="${obj.idConcierto}">${obj.nombreConcierto} - ${obj.artista}</option>`
    }
    document.querySelector("#selectReservaDeEntradas").innerHTML = texto;
}

function actualizarSelectConciertoEnOfertaCliente() {
    let lista = sistema.obtenerConciertosActivosYEnOferta();
    let texto = "";
    for (let i = 0; i < lista.length; i++) {
        let obj = lista[i];
        texto += `<option value="${obj.idConcierto}">${obj.nombreConcierto} - ${obj.artista}</option>`
    }
    document.querySelector("#slcConciertoOfertaCliente").innerHTML = texto;
}

function actualizarSelectConciertosConCupos() {
    let lista = sistema.obtenerConciertosActivos();
    let texto = "";
    for (let i = 0; i < lista.length; i++) {
        let obj = lista[i];
        texto += `<option value="${obj.idConcierto}">${obj.nombreConcierto} - ${obj.artista}</option>`
    }
    document.querySelector("#slcModificarCupos").innerHTML = texto;
}


/* ---------------------------------------------- */
/* -----------------CARGAR CONCIERTOS EN TABLAS------------------------ */

function actualizarTablaConciertosCliente() {
    let lista = sistema.obtenerConciertosActivos();
    let texto = ``;
    for (let i = 0; i < lista.length; i++) {
        let obj = lista[i];
        texto += `  <tr>
                        <td> <img src="${obj.foto}" alt="Foto concierto "></td>
                        <td>${obj.nombreConcierto}</td>
                        <td>${obj.artista}</td>
                        <td>${obj.descripcion}</td>
                        <td>${obj.precio}</td>
                        <td>${obj.enOferta()}</td>
                    </tr>`
    }

    document.querySelector("#tablaConciertosCliente").innerHTML = texto
}

function actualizarTablaConciertosReservadosCliente() {
    let lista = sistema.obtenerMisReservas();
    let texto = ``;
    for (let i = 0; i < lista.length; i++) {
        let obj = lista[i];
        let boton = ""
        if (obj.estado == sistema.ESTADO_PENDIENTE) {
            boton = `<input type="button" value="Cancelar entrada" class="botonCancelarEntrada" id="${obj.idReserva}-cancelar">`
        }
        texto += `  <tr>
                        <td>${obj.concierto.nombreConcierto}</td>
                        <td>${obj.cantidad}</td>
                        <td>$${obj.monto}</td>
                        <td>${obj.estado}</td>
                        <td>${boton}</td>
                    </tr>`
    }
    document.querySelector("#tablaHistorialCliente").innerHTML = texto

    let listaBotonCancelar = document.querySelectorAll(".botonCancelarEntrada");
    for (let i = 0; i < listaBotonCancelar.length; i++) {
        let boton = listaBotonCancelar[i];
        boton.addEventListener("click", cancelarReservaDesdeTabla);
    }

}

function cancelarReservaDesdeTabla() {
    let idCancelar = parseInt(this.id)
    sistema.cancelarReservaPorID(idCancelar);
    actualizarSectionCliente()
}

function actualizarTablaConciertosEntradasAprobadas() {
    let lista = sistema.obtenerReservasAprobadas();
    let texto = ``;
    for (let i = 0; i < lista.length; i++) {
        let obj = lista[i];
        texto += `  <tr>
                         <td>${obj.concierto.nombreConcierto}</td>
                        <td>${obj.cliente}</td>
                        <td>${obj.cliente.id}</td>
                        <td>${obj.cantidad}</td>
                    
                    </tr>`
    }

    document.querySelector("#tablaEntradasAprobadas").innerHTML = texto
}

function actualizarTablaConciertosPendientesAdmin() {
    let lista = sistema.obtenerReservasPendientes();
    let texto = ``;
    for (let i = 0; i < lista.length; i++) {
        let obj = lista[i];
        let boton = ""
        if (obj.estado == sistema.ESTADO_PENDIENTE) {
            boton = `<input type="button" value="Procesar entrada" class="botonAprobarEntrada" id="${obj.idReserva}-aprobar">`
        }
        texto += `  <tr>
                        <td>${obj.concierto.nombreConcierto}</td>
                        <td>${obj.cliente}</td>
                        <td>${obj.cliente.id}</td>
                        <td>${obj.cantidad}</td>
                        <td>${boton}</td>
                    </tr>`
    }

    document.querySelector("#tablaEntradasPendientes").innerHTML = texto

    let listaBotonCancelar = document.querySelectorAll(".botonAprobarEntrada");

    for (let i = 0; i < listaBotonCancelar.length; i++) {
        let boton = listaBotonCancelar[i];
        boton.addEventListener("click", aprobarReservaDesdeTabla);
    }
}

function aprobarReservaDesdeTabla() {
    let aux = this.id.split("-") 
    let idAprobar = aux[0]
    sistema.procesarReservaPorID(idAprobar);
    actualizarSectionAdministrador()
    actualizarSectionCliente()
}

function actualizarTablaConciertosEntradasCanceladas() {
    let lista = sistema.obtenerReservasCanceladas();
    let texto = ``;
    for (let i = 0; i < lista.length; i++) {
        let obj = lista[i];
        texto += `  <tr>
                         <td>${obj.concierto.nombreConcierto}</td>
                        <td>${obj.cliente}</td>
                        <td>${obj.cliente.id}</td>
                        <td>${obj.cantidad}</td>
                    
                    </tr>`
    }

    document.querySelector("#tablaEntradasCanceladas").innerHTML = texto
}



function actualizarTablaConciertosAActivarOPausarAdmin() {
    let texto = ``;
    for (let i = 0; i < sistema.datosConcierto.length; i++) {
        let obj = sistema.datosConcierto[i]
        let boton = `<input type="button" value="Activar" class="botonActivarConcierto" id="${obj.idConcierto}-activar">`
        if (obj.activo && obj.cuposDisponibles > 0) {
            boton = `<input type="button" value="Pausar" class="botonPausarConcierto" id="${obj.idConcierto}-pausar">`
        }
        if (obj.cuposDisponibles == 0) {
            boton = ""
        }
        let activo = "Pausado"
        if (obj.activo == true && obj.cuposDisponibles > 0) {
            activo = "Activo"
        }
        texto += `  <tr>
                        <td>${obj.nombreConcierto}</td>
                        <td>${activo}</td>
                        <td>${boton}</td>
                    </tr>`
    }

    document.querySelector("#tablaConciertosAActivarOPausarAdmin").innerHTML = texto


    let listaDeBotonesActivar = document.querySelectorAll(".botonActivarConcierto");

    for (let i = 0; i < listaDeBotonesActivar.length; i++) {
        let boton = listaDeBotonesActivar[i];
        boton.addEventListener("click", activarConciertoDesdeTabla);
    }

    let listaDeBotonesDesactivar = document.querySelectorAll(".botonPausarConcierto");
    for (let i = 0; i < listaDeBotonesDesactivar.length; i++) {
        let boton = listaDeBotonesDesactivar[i];
        boton.addEventListener("click", pausarConciertoDesdeTabla);
    }

}

function activarConciertoDesdeTabla() {
    let aux = this.id.split("-") // ["CON_ID_1", "pausar"]
    let idActivar = aux[0]
    sistema.activarConciertoPorID(idActivar);
    actualizarSectionAdministrador()

}

function pausarConciertoDesdeTabla() {
    //this.id  CON_ID_1-pausar
    let aux = this.id.split("-") // ["CON_ID_1", "pausar"]
    let idPausar = aux[0]
    sistema.pausarConciertoPorID(idPausar);
    actualizarSectionAdministrador()

}


function actualizarTablaConciertosEnOfertaAdmin() {
    let lista = sistema.obtenerTodosLosConciertos();
    let texto = ``;
    for (let i = 0; i < lista.length; i++) {
        let obj = lista[i];
        let boton = `<input type="button" value="Agregar oferta" class="botonActivar" id="${obj.idConcierto}-activar">`
        if (obj.oferta) {
            boton = `<input type="button" value="Quitar oferta" class="botonDesactivar" id="${obj.idConcierto}-desactivar">`
        }
        texto += `  <tr>
                        <td>${obj.nombreConcierto}</td>
                        <td>${obj.enOferta()}</td>
                        <td>${boton}</td>
                    </tr>`
    }

    document.querySelector("#tablaConciertosOfertaAdmin").innerHTML = texto

    let listaDeBotonesActivar = document.querySelectorAll(".botonActivar");

    for (let i = 0; i < listaDeBotonesActivar.length; i++) {
        let boton = listaDeBotonesActivar[i];
        boton.addEventListener("click", activarOfertaDesdeTabla);
    }

    let listaDeBotonesDesactivar = document.querySelectorAll(".botonDesactivar");
    for (let i = 0; i < listaDeBotonesDesactivar.length; i++) {
        let boton = listaDeBotonesDesactivar[i];
        boton.addEventListener("click", desactivarOfertaDesdeTabla);
    }
}

function activarOfertaDesdeTabla() {
    let aux = this.id.split("-")
    let idActivar = aux[0]
    sistema.activarOfertaConcierto(idActivar);
    actualizarSectionAdministrador()
}

function desactivarOfertaDesdeTabla() {

    let aux = this.id.split("-") // ["CON_ID_1", "pausar"]
    let idDesactivar = aux[0]
    sistema.desactivarOfertaConcierto(idDesactivar);
    actualizarSectionAdministrador()

}

function actualizarTablaInformeGanancias() {

    let conciertos = sistema.obtenerTodosLosConciertos()
    let reservas = sistema.obtenerTodasLasReservas();

    let texto = ``;

    for (let i = 0; i < conciertos.length; i++) {
        let objConcierto = conciertos[i]

        let entradasTotales = 0
        let montoTotal = 0

        for (let i = 0; i < reservas.length; i++) {
            let objReserva = reservas[i]

            if (objReserva.concierto == objConcierto && objReserva.estado == sistema.ESTADO_APROBADO) {
                entradasTotales += objReserva.cantidad
                montoTotal += objReserva.monto
            }

        }
        texto += `<tr>
                      <td>${objConcierto.nombreConcierto}</td>
                      <td>${entradasTotales}</td>
                      <td>$${montoTotal}</td>
                  </tr>`

    }

    document.querySelector("#tablaInformeGanancias").innerHTML = texto
}


function actualizarTablaConciertosEnOfertaCliente() {
    let lista = sistema.obtenerConciertosActivosYEnOferta();
    let texto = ``;
    for (let i = 0; i < lista.length; i++) {
        let obj = lista[i];
        texto += `  <tr>
                        <td> <img src="${obj.foto}" alt="Foto concierto "></td>
                        <td>${obj.nombreConcierto}</td>
                        <td>${obj.artista}</td>
                        <td>${obj.descripcion}</td>
                        <td>${obj.precio}</td>
                    </tr>`
    }

    document.querySelector("#tablaConciertosOfertaCliente").innerHTML = texto
}

/* ------------------------------------- */

/* CARGA DE PARRAFOS / SPAN */
function parrafoCuposDisponiblesParaCliente() {
    let idConciertoSelect = document.querySelector("#selectReservaDeEntradas").value
    let cupos = sistema.obtenerCuposDisponibles(idConciertoSelect);
    document.querySelector("#spanCuposDispoEnReserva").innerHTML = cupos;
}

function parrafoCuposDisponiblesParaConciertoEnOfertaCliente() {
    let idConciertoSelect = document.querySelector("#slcConciertoOfertaCliente").value
    let cupos = sistema.obtenerCuposDisponibles(idConciertoSelect);
    document.querySelector("#spanCuposDispoEnReservaOferta").innerHTML = cupos;

}
function parrafoObtenerCuposDisponiblesParaModificarAdmin() {
    let idConciertoSelect = document.querySelector("#slcModificarCupos").value;
    let cupos = sistema.obtenerCuposDisponibles(idConciertoSelect);
    document.querySelector("#mostrarCupos").innerHTML = "Cantidad de cupos disponibles: " + cupos;
}

function parrafoSaldoCliente() {
    let saldoUsuario = sistema.usuarioLogueado.saldo;
    document.querySelector("#spanSaldoDispoCliente").innerHTML = `$${saldoUsuario}`
}

function parrafoMontoFinalCliente() {
    let montoFinal = 0;

    for (let i = 0; i < sistema.datosReserva.length; i++) {
        let objReserva = sistema.datosReserva[i];
        if (objReserva.estado == sistema.ESTADO_APROBADO) {
            if (objReserva.cliente == sistema.usuarioLogueado) {
                montoFinal += objReserva.monto;
            }
        }
    }
    document.querySelector("#spanMontoFinalCliente").innerHTML = `$${montoFinal}`
}

function parrafoInformeGananciasAdmin() {
    let acumuladoTotal = 0

    for (let i = 0; i < sistema.datosReserva.length; i++) {
        let objReserva = sistema.datosReserva[i];

        if (objReserva.estado == sistema.ESTADO_APROBADO) {
            acumuladoTotal += objReserva.monto;
        }
        document.querySelector("#spanMontoTotalAdmin").innerHTML = `$${acumuladoTotal}`

    }

}

/* ------------------------------------------- */

function logout() {
    sistema.realizarLogout()
    mostrarSeccion("sectionInicio")
}

function contraseniaValida(contrasenia) {

    let contMay = 0
    let contMin = 0
    let contNum = 0
    let numeros = "0123456789"

    for (let i = 0; i < contrasenia.length; i++) {

        let letra = contrasenia.charCodeAt(i);
        let letra2 = contrasenia.charAt(i)

        if (letra >= 65 && letra <= 90) {
            contMay++
        } else if (letra >= 97 && letra <= 122) {
            contMin++
        } else if (numeros.includes(letra2)) {
            contNum++
        }

    }
    if (contMay <= 0 || contMin <= 0 || contNum <= 0 || contrasenia.length < 5) {
        return false;
    }
    return true;

}


function mostrarSeccion(id) {
    ocultarSection()

    document.querySelector("#" + id).style.display = "block"

}

function ocultarSection() {
    let secciones = document.querySelectorAll(".seccion");
    for (let i = 0; i < secciones.length; i++) {
        let seccion = secciones[i]
        seccion.style.display = "none"
    }
}

