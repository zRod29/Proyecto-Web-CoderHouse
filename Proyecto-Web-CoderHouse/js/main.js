/*
if = si
else if = PERO SI NO
else = de lo contrario

=== Igualdad estricta
!== Desigualdad estricta:
4>1  Mayor que
1<2 = menor que
>= y <= Mayor/menor o igual
OR (||) - "Al menos uno debe servir"
ND (&&) - "Todo debe ser verdad"
NOT (!) - "El gran inversor"
*/                 




function solicitarDatos() {
    let nombre = prompt("Ingrese su nombre:");
    let servicio = prompt(
        "Seleccione el trabajo que desea realizar:\n" +
        "1 - Rejas\n" +
        "2 - Portones\n" +
        "3 - Barandas\n" +
        "4 - Escaleras\n" +
        "5 - Pérgolas"
    );
    let ancho = Number(prompt("Ingrese el ancho en metros:"));
    let alto = Number(prompt("Ingrese el alto en metros:"));
    return {
        nombre: nombre,
        servicio: servicio,
        ancho: ancho,
        alto: alto
    };
}

function calcularPresupuesto(servicio, ancho, alto) {

    let precioPorMetro = 0;

    if (servicio === "1") {
        precioPorMetro = 50000;

    } else if (servicio === "2") {
        precioPorMetro = 80000;

    } else if (servicio === "3") {
        precioPorMetro = 60000;

    } else if (servicio === "4") {
        precioPorMetro = 90000;

    } else if (servicio === "5") {
        precioPorMetro = 70000;

    } else {
        return null;
    }

    let metrosCuadrados = ancho * alto;
    let presupuesto = metrosCuadrados * precioPorMetro;
    return presupuesto;
}


// 3. SALIDA DE DATOS (FUNCIÓN FLECHA)
const mostrarResultado = (nombre, servicio, presupuesto) => {
    let trabajos = {
        "1": "Rejas",
        "2": "Portones",
        "3": "Barandas",
        "4": "Escaleras",
        "5": "Pérgolas"
    };
    console.log("----- PRESUPUESTO ARTERRO -----");
    console.log("Cliente: " + nombre);
    console.log("Trabajo: " + trabajos[servicio]);
    console.log("Presupuesto estimado: $" + presupuesto);
    alert(
        "Presupuesto estimado\n\n" +
        "Cliente: " + nombre + "\n" +
        "Trabajo: " + trabajos[servicio] + "\n" +
        "Total: $" + presupuesto
    );
};



function iniciarSimulador() {
    let continuar = true;
    while (continuar) {
        let datos = solicitarDatos();
        if (
            datos.nombre === null ||
            datos.nombre.trim() === "" ||
            datos.ancho <= 0 ||
            datos.alto <= 0 ||
            isNaN(datos.ancho) ||
            isNaN(datos.alto)
        ) {
            alert("Datos inválidos. Intente nuevamente.");
        } else {
            let presupuesto = calcularPresupuesto(
                datos.servicio,
                datos.ancho,
                datos.alto
            );
            if (presupuesto === null) {
                alert("La opción seleccionada no es válida.");
            } else {
                mostrarResultado(
                    datos.nombre,
                    datos.servicio,
                    presupuesto
                );
            }
        }
        continuar = confirm("¿Desea realizar otra cotización?");
    }    
    alert("Gracias por utilizar el simulador de Arterro.");
}

iniciarSimulador();









// lo comento para despues ocupar el que ya tenia antes de haer la preentrega de funciones y si me llego a quedar con el queocupa aleratas tengo que hacer que me ponga los prompt se activen cuando se aprete un boton que diga calcular presupuesto

/*const formulario = document.getElementById("formularioProyecto2");

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    let continuar = true;

    while (continuar) {

        let servicio = document.getElementById("servicio2").value;
        let ancho = parseFloat(document.getElementById("ancho").value);
        let alto = parseFloat(document.getElementById("alto").value);

        if (servicio === "") {
            alert("Por favor, seleccioná un tipo de trabajo.");
            continuar = false;

        } else if (isNaN(ancho) || isNaN(alto)) {
            alert("Por favor, ingresá medidas válidas.");
            continuar = false;

        } else {

            let metrosCuadrados = ancho * alto;
            let precioPorMetro = 0;

            if (servicio === "rejas") {
                precioPorMetro = 50000;

            } else if (servicio === "portones") {
                precioPorMetro = 80000;

            } else if (servicio === "barandas") {
                precioPorMetro = 60000;

            } else if (servicio === "escaleras") {
                precioPorMetro = 90000;

            } else if (servicio === "estructuras") {
                precioPorMetro = 70000;
            }

            let presupuesto = metrosCuadrados * precioPorMetro;

            alert(
                "Presupuesto estimado\n\n" +
                "Trabajo: " + servicio + "\n" +
                "Superficie: " + metrosCuadrados + " m²\n" +
                "Precio estimado: $" + presupuesto
            );

            continuar = false;
        }
    }
});*/

const formProyecto = document.getElementById('formularioProyecto');

formProyecto.addEventListener('submit', function(evento) {
    evento.preventDefault();
    
    const nombreCompleto = document.getElementById('nombre').value;
    const telefonoCliente = document.getElementById('telefono').value;
    const tipoServicio = document.getElementById('servicio').value;
    const medidas = document.getElementById('medidas').value || "No especificadas";
    const descripcion = document.getElementById('descripcion').value || "Sin descripción";
    
    const tuNumeroWhatsApp = "5493772564776"; 

    const textoMensaje = `¡Hola! Me interesa un presupuesto:\n\n` +
                        `*Nombre:* ${nombreCompleto}\n` +
                        `*Teléfono:* ${telefonoCliente}\n` +
                        `*Trabajo:* ${tipoServicio}\n` +
                        `*Medidas:* ${medidas}\n` +
                        `*Descripción:* ${descripcion}`;
    
    const mensajeCodificado = encodeURIComponent(textoMensaje);
    
    const urlWhatsApp = `https://wa.me/${tuNumeroWhatsApp}?text=${mensajeCodificado}`;
    
    window.open(urlWhatsApp, '_blank');
});


