/* let nombre = prompt("Ingrese un nombre: ")
let persona = {
    nombre: nombre,
    edad: 34,
    profesion: "Desarrollador",
    salario: 1400000,
    trabajar: function () {
        console.log("Estoy trabajando...")
    },
    pasatiempos: ["Escuchar musica", "Comprar Zapatos", "Viajar cada mes"],
    tieneEmpleo: true,
    ubicacion: {
        latitud: 132423423452345,
        longitud: 3412341234123412,
        direccion: {
            pais: "Colombia",
            descripcion: {
                calle: 10,
                carrera: 10
            }
        }
    }
}
console.log(persona)
console.log(persona.ubicacion.direccion.pais)
console.log(persona.pasatiempos[2])
persona.trabajar()

function validarMayoriaEdad() {
    if (persona.edad >= 18) {
        console.log("La persona es mayor de edad");
    } else {
        console.log("La persona es menor de edad");
    }
}
validarMayoriaEdad()


let marca = prompt("Ingrese la marca del celular...")
let memoria = prompt("Ingrese el almacenamiento...")
let camara = prompt("Ingrese la resolución de la camara principal...")


let celular = {
    marca: marca,
    memoria: memoria,
    camara: camara
}

console.log(celular) */

let estudiantes = [] /* Arreglo vacio */

function registrarEstudiante(){ /* FUNCION REGULAR DECLARATIVA */
    let nombre = prompt ("Ingrese el nombre del estudiante ")
    let documento = prompt ("Ingrese el documento del estudiante ")
    let nota = prompt("Ingres ela nota del estudiante ")
    let estudiante = (nombre, documento, nota)
    estudiantes.push(estudiante)
}

let buscarEstudiante = () =>{ /* FUNCION FLECHA */

}

function buscarEstudiantesGnararon(){ /* FUNCION REGULAR DECLARATIVA */

}

function filtrarEstudiantesConpLanDeMejoramiento(){ /* FUNCION REGULAR DECLARATIVA */

}

function filtrarEstudiantesPerdieron(){ /* FUNCION REGULAR DECLARATIVA */

}

let repetir = false
while (repetir) {
    let opcion = prompt("Ingrese una opcion: \n 1. Registrar estudiante \n2. Buscar estudiante  \n3. listar  estudiantes que ganaron  \n4. Filtrar estudiantes con plan de mejoramiento \n5. Filtrar estudiantes que perdieron \n6. Salir")
    switch (opcion) {
        case "1":
            registrarEstudiante()
            break
        case "2":
            buscarEstudiante()
            break
        case "3":
            buscarEstudiantesGnararon()
            break
        case "4":
            filtrarEstudiantesConpLanDeMejoramiento()
            break
        case "5":
            filtrarEstudiantesPerdieron()
            break
        case "6":
            repetir = false
            break
        default:
            console.log("Opcion no valida")
            break
    }
}
