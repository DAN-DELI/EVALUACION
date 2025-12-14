import PromptSync from "prompt-sync";
const prompt = PromptSync()

import { recolectarDatos, datosDeSalida  } from "./funciones.js";




//=================================================================================================
// 1. LLAMA LA FUNCION "recolectarDatos" Y CREAR UNA COPIA DE ESTA SIN INTERVENIR CON LA PRINCIPAL 
//=================================================================================================

// Ejecutar la función una sola vez y guardar el resultado
const listaDeTransacciones = recolectarDatos()

// Hacer una copia sin intervenir con la original




//=========================================================
// 2. CREAMOS COPIAS INMUTABLES DE LAS 3 ARRAYS DE OBJETOS
//=========================================================

// Copia de el array con todos los objetos
const copiaDatosTransaccion = [...listaDeTransacciones.datosTransaccion]

// Copia de el array con las transacciones aceptadas
const copiaTransaccionesAceptadas = [...listaDeTransacciones.transaccionesAceptadas]

// Copia de el array con las transacciones denegadas
const copiaTransaccionesDenegadas = [...listaDeTransacciones.transaccionDenegadas]




//==========================================================================
// ANALIZAMOS QUE LOS ARRAYS NO ESTEN VACIOS, Y SI LO ESTAN, ACLARAMOS ESTO.
//==========================================================================

const copiaDatosDeSalida = datosDeSalida(copiaDatosTransaccion, copiaTransaccionesAceptadas, copiaTransaccionesDenegadas)



// Transacciones procesadas: 15
// Transacciones válidas: 11
// Transacciones rechazadas: 4
// Total en depósitos: $3.500.000
// Total en retiros: $1.200.000


// return {
//         tranRegistradas,
//         transValidas,
//         transDenegadas,
//         depositoMonto,
//         retiroMonto,
//         TransaccionMonto
//     }


//================================
// MOSTRAMOS LOS DATOS DE SALIDA.
//================================

console.log("\nCantidad de transacciones rgistradas:");
console.log(copiaDatosDeSalida.transRegistradas);

console.log("\nNumero de transacciones validas:");
console.log(copiaDatosDeSalida.transValidas);

console.log("\nNumero de transacciones denegadas:");
console.log(copiaDatosDeSalida.transDenegadas);

console.log("\nValor total en depositos realizados:");
console.log(copiaDatosDeSalida.depositoMonto);

console.log("\nValor total en retiros realizados:");
console.log(copiaDatosDeSalida.retiroMonto);

console.log("\nValor total en transacciones realizadas: ");
console.log(copiaDatosDeSalida.TransaccionMonto);