class Sistema {

    ESTADO_PENDIENTE = "Pendiente";
    ESTADO_CANCELADO = "Cancelada";
    ESTADO_APROBADO = "Aprobada";

    constructor() {
        this.datosCliente = [];
        this.datosAdmin = []
        this.datosConcierto = []
        this.datosReserva = []
        this.usuarioLogueado = null;
    }

    precargaDeDatos() {
        this.datosAdmin.push(new Administrador("11", "11"));
        this.datosAdmin.push(new Administrador("22", "22"));
        this.datosCliente.push(new Cliente("Robot", "user1", "user1", "11", 10000));
        this.datosCliente.push(new Cliente("user2", "user2", "user2", "11", 10000));
        this.datosCliente.push(new Cliente("user2", "user2", "user2", "11", 10000));
        this.datosCliente.push(new Cliente("user3", "user3", "user3", "11", 10000));
        this.datosCliente.push(new Cliente("user4", "user4", "user4", "11", 10000));
        this.datosCliente.push(new Cliente("user5", "user5", "user5", "11", 10000));
        this.datosCliente.push(new Cliente("user6", "user6", "user6", "11", 10000));
        this.datosCliente.push(new Cliente("user7", "user7", "user7", "11", 10000));
        this.datosCliente.push(new Cliente("user8", "user8", "user8", "11", 10000));
        this.datosCliente.push(new Cliente("user9", "user9", "user9", "11", 10000));
        this.datosConcierto.push(new Concierto("Concierto1", "Pheretrum", 1500, "Banda de metal extremo", "img/Foto1.jpg", 50, true, true));
        this.datosConcierto.push(new Concierto("Concierto2", "Pandemonium", 1500, "Banda de metal extremo", "img/Foto2.webp", 50, true, true))
        this.datosConcierto.push(new Concierto("Concierto3", "Deforme", 1500, "Banda de metal", "img/Foto3.webp", 50, true, true))
        this.datosConcierto.push(new Concierto("Concierto4", "Messiah", 1500, "Banda de metal extremo", "img/Foto4.jpg", 50, false, true))
        this.datosConcierto.push(new Concierto("Concierto5", "Salve", 1500, "Banda de metal extremo", "img/Foto5.webp", 50, false, true))
        this.datosReserva.push(new Reserva( this.datosCliente[0],  this.datosConcierto[0], 5, this.ESTADO_CANCELADO))
        this.datosReserva.push(new Reserva( this.datosCliente[0],  this.datosConcierto[2], 3, this.ESTADO_CANCELADO))
        this.datosReserva.push(new Reserva( this.datosCliente[2],  this.datosConcierto[3], 1, this.ESTADO_PENDIENTE))
        this.datosReserva.push(new Reserva( this.datosCliente[3],  this.datosConcierto[1], 2, this.ESTADO_APROBADO))
        this.datosReserva.push(new Reserva( this.datosCliente[7],  this.datosConcierto[4], 7, this.ESTADO_PENDIENTE))
        this.datosReserva.push(new Reserva( this.datosCliente[5],  this.datosConcierto[1], 2, this.ESTADO_PENDIENTE))
        this.datosReserva.push(new Reserva( this.datosCliente[6],  this.datosConcierto[4], 1, this.ESTADO_CANCELADO))
        this.datosReserva.push(new Reserva( this.datosCliente[3],  this.datosConcierto[0], 7, this.ESTADO_CANCELADO))
        this.datosReserva.push(new Reserva( this.datosCliente[4],  this.datosConcierto[2], 3, this.ESTADO_APROBADO))
        this.datosReserva.push(new Reserva( this.datosCliente[4],  this.datosConcierto[3], 3, this.ESTADO_PENDIENTE))
        this.datosCliente[3].saldo = 7000;
        this.datosCliente[4].saldo = 5500;
    }

    /* Funciones */

    realizarLoginAdministrador(nombreUsuario, contrasenia) {
        let acceso = false;
        for (let i = 0; i < this.datosAdmin.length && !acceso; i++) {
            let objActual = this.datosAdmin[i]
            if (objActual.nombreUsuario == nombreUsuario && objActual.contrasenia == contrasenia) {
                acceso = true;
                this.usuarioLogueado = objActual
            }

        }
        return acceso;

    }
    realizarLoginCliente(nombreUsuario, contrasenia) {

        let acceso = false;
        for (let i = 0; i < this.datosCliente.length && !acceso; i++) {
            let objActual = this.datosCliente[i]
            if (objActual.nombreUsuario.toLowerCase() == nombreUsuario.toLowerCase() && objActual.contrasenia == contrasenia) {
                acceso = true;
                this.usuarioLogueado = objActual
            }

        }
        return acceso;

    }

    realizarReserva(idConcierto, cantidadEntradas) {
        let ok = false;
        let estado = this.ESTADO_PENDIENTE
        let objConcierto = this.obtenerConciertoPorID(idConcierto);

        ok = true;
        let objReserva = new Reserva(this.usuarioLogueado, objConcierto, cantidadEntradas, estado);
        this.datosReserva.push(objReserva);

        return ok;
    }

    realizarReservaOferta(idConcierto, cantidadEntradas) {
        let ok = false;
        let estado = this.ESTADO_PENDIENTE
        let objConcierto = this.obtenerConciertosEnOferta(idConcierto);
        if (objConcierto.cuposDisponibles >= cantidadEntradas) {
            ok = true;
            let objReserva = new Reserva(this.usuarioLogueado, objConcierto, cantidadEntradas, estado);
            this.datosReserva.push(objReserva);
        }

        return ok;
    }


    agregarUsuario(nombre, apellido, nombreUsuario, contrasenia) {
        let objCliente = new Cliente(nombre, apellido, nombreUsuario, contrasenia)
        this.datosCliente.push(objCliente)

    }

    agregarConcierto(nombreConcierto, nombreArtista, precio, descripcion, foto, cuposDisponibles, radioSi, radioNo, activo) {
        let objConcierto = new Concierto(nombreConcierto, nombreArtista, precio, descripcion, foto, cuposDisponibles, radioSi, radioNo, activo)
        this.datosConcierto.push(objConcierto)
    }


    existeNombre(nombreUsuario) {
        let existe = false;

        for (let i = 0; i < this.datosCliente.length && !existe; i++) {
            let obj = this.datosCliente[i];

            if (obj.nombreUsuario.toLowerCase() == nombreUsuario.toLowerCase()) {
                existe = true;
            }
        }
        return existe;
    }

    existeNombreConcierto(nombreConcierto) {
        let existe = false;

        for (let i = 0; i < this.datosConcierto.length && !existe; i++) {
            let obj = this.datosConcierto[i];

            if (obj.nombreConcierto.toLowerCase() == nombreConcierto.toLowerCase()) {
                existe = true;
            }
        }
        return existe;
    }

    
    existeReserva(idConcierto) {
        let existe = false;
        
        for (let i = 0; i < this.datosReserva.length && !existe; i++) {
            let objReserva = this.datosReserva[i];

            if (objReserva.cliente.id == this.usuarioLogueado.id && objReserva.concierto.idConcierto == idConcierto && objReserva.estado != this.ESTADO_CANCELADO) {
                existe = true;
            }
        }
        return existe;
    }

    obtenerReservaPorID(id) {
        let resp = null;
        for (let i = 0; i < this.datosReserva.length && resp == null; i++) {
            let obj = this.datosReserva[i];
            if (obj.idReserva == id) {
                resp = obj;
            }
        }
        return resp;
    }

    obtenerTodasLasReservas() {
        return this.datosReserva;
    }
    obtenerTodosLosConciertos() {
        return this.datosConcierto;
    }

    obtenerMisReservas() {
        let lista = [];
        for (let i = 0; i < this.datosReserva.length; i++) {
            let obj = this.datosReserva[i];
            if (this.usuarioLogueado == obj.cliente) {
                lista.push(obj);
            }
        }
        return lista;
    }

    obtenerConciertosNoActivos() {
        let lista = [];
        for (let i = 0; i < this.datosConcierto.length; i++) {
            let obj = this.datosConcierto[i];
            if (!obj.activo) { //obj.activo == true
                lista.push(obj);
            }
        }
        return lista;
    }

    obtenerConciertosActivos() {
        let lista = [];
        for (let i = 0; i < this.datosConcierto.length; i++) {
            let obj = this.datosConcierto[i];
            if (obj.activo) {
                lista.push(obj);
            }
        }
        return lista;
    }

     obtenerConciertosActivosYEnOferta() {
        let lista = [];
        for (let i = 0; i < this.datosConcierto.length; i++) {
            let obj = this.datosConcierto[i];
            if (obj.activo && obj.oferta) {
                lista.push(obj);
            }
        }
        return lista;
    }

    obtenerConciertosSinOferta() {
        let lista = [];
        for (let i = 0; i < this.datosConcierto.length; i++) {
            let obj = this.datosConcierto[i];
            if (!obj.oferta) { 
                lista.push(obj);
            }
        }
        return lista;
    }

    obtenerConciertosEnOferta() {
        let lista = [];
        for (let i = 0; i < this.datosConcierto.length; i++) {
            let obj = this.datosConcierto[i];
            if (obj.oferta && obj.cuposDisponibles > 0) {
                lista.push(obj);
            }
        }
        return lista;
    }

    obtenerReservasAprobadas() {
        let lista = [];
        for (let i = 0; i < this.datosReserva.length; i++) {
            let obj = this.datosReserva[i];
            if (obj.estado == this.ESTADO_APROBADO) {
                lista.push(obj);
            }
        }
        return lista;
    }

    obtenerReservasCanceladas() {
        let lista = [];
        for (let i = 0; i < this.datosReserva.length; i++) {
            let obj = this.datosReserva[i];
            if (obj.estado == this.ESTADO_CANCELADO) {
                lista.push(obj);
            }
        }
        return lista;
    }

    obtenerReservasPendientes() {
        let lista = [];
        for (let i = 0; i < this.datosReserva.length; i++) {
            let obj = this.datosReserva[i];
            if (obj.estado == this.ESTADO_PENDIENTE) {
                lista.push(obj);
            }
        }
        return lista;
    }


    obtenerConciertoPorID(id) {
        let resp = null;
        for (let i = 0; i < this.datosConcierto.length && resp == null; i++) {
            let obj = this.datosConcierto[i];
            if (obj.idConcierto == id) { 
                resp = obj;
            }

        }
        return resp;
    }


    cancelarReservaPorID(id) {
        let objReserva = this.obtenerReservaPorID(id);

        objReserva.estado = this.ESTADO_CANCELADO

    }

    procesarReservaPorID(id) {
        let objReserva = this.obtenerReservaPorID(id);
        if (objReserva.concierto.activo == true && objReserva.cliente.saldo >= objReserva.monto
            && objReserva.cantidad <= objReserva.concierto.cuposDisponibles) {

            objReserva.estado = this.ESTADO_APROBADO
            objReserva.concierto.cuposDisponibles -= objReserva.cantidad
            if (objReserva.concierto.cuposDisponibles == 0) {
                objReserva.concierto.activo = false;
            }
            objReserva.cliente.saldo -= objReserva.monto


        } else {
            objReserva.estado = this.ESTADO_CANCELADO
        }

    }

    activarOfertaConcierto(id) {
        let objConcierto = this.obtenerConciertoPorID(id);
        objConcierto.oferta = true;
    }

    desactivarOfertaConcierto(id) {
        let objConcierto = this.obtenerConciertoPorID(id);

        objConcierto.oferta = false;
    }

    activarConciertoPorID(id) {
        let objConcierto = this.obtenerConciertoPorID(id);
        objConcierto.activo = true;
    }
    pausarConciertoPorID(id) {
        let objConcierto = this.obtenerConciertoPorID(id);
        objConcierto.activo = false;
    }

    obtenerCuposDisponibles(idConcierto) {
        let resp = ""
        for (let i = 0; i < this.datosConcierto.length; i++) {
            let obj = this.datosConcierto[i];
            if (obj.idConcierto == idConcierto) { 
                resp = obj.cuposDisponibles;
                return resp;
            }
        }
        return 0;
    }

    modificarCupos(idConcierto, cupos) {
        let objConcierto = this.obtenerConciertoPorID(idConcierto)
        objConcierto.cuposDisponibles = cupos;
        if (cupos == 0) {
            objConcierto.activo = false;
        }
    }


    realizarLogout() {
        this.usuarioLogueado = null;
    }

}

/* Clases */

class Administrador {
    constructor(nombreUsuario, contrasenia) {
        this.nombreUsuario = nombreUsuario
        this.contrasenia = contrasenia
    }
}

let IDDeCliente = 0

class Cliente {

    constructor(nombre, apellido, nombreUsuario, contrasenia, saldo) {
        this.id = IDDeCliente++
        this.nombre = nombre
        this.apellido = apellido
        this.nombreUsuario = nombreUsuario
        this.contrasenia = contrasenia
        this.saldo = 10000
    }

    toString() {
        let texto = `${this.nombre}`
        return texto;
    }
}

let IDDeConcierto = 0
class Concierto {
    constructor(nombreConcierto, nombreArtista, precio, descripcion, foto, cuposDisponibles, oferta, activo) {
        this.idConcierto = "CON_ID_" + IDDeConcierto++
        this.nombreConcierto = nombreConcierto
        this.artista = nombreArtista
        this.precio = precio
        this.descripcion = descripcion
        this.foto = foto
        this.cuposDisponibles = cuposDisponibles
        this.oferta = oferta
        this.activo = activo
    }

    estaActivo() {
        let resp = "Pausado";
        if (this.activo) {
            resp = "Activo";
        }

        return resp;
    }
    

    enOferta() {
        let resp = "Precio estandar";
        if (this.oferta) {
            resp = "En oferta";
        }
        return resp;
    }

}

let IdDeReserva = 0
class Reserva {
    constructor(cliente, concierto, cantidad, estado) {
        this.idReserva = IdDeReserva++
        this.cliente = cliente
        this.concierto = concierto
        this.cantidad = cantidad
        this.estado = estado
        this.monto = concierto.precio * cantidad;

        if (this.cantidad >= 4) {
            this.monto = this.monto * 0.90
        }
    }

}