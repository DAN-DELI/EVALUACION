//                                                                                  ====================================
//                                                                                              FUNCIONES 
//                                                                                  ====================================


//==================================================================================
// IMPORTAMOS EL PROMPT-SYNC PARA TRABAJAR DESDE LA CONSOLA:
//==================================================================================
import PromptSync from "prompt-sync";
const prompt = PromptSync()



//==================================================================================
// DECLARAMOS LOS ARRAYS VACÍOS:
//==================================================================================
// Creamos un array vacío que contendra todos los objetos registrados:
let datosTransaccion = []


// Creamos un array vacío que contendra las transacciones que hayan sido validadas:
let transaccionesAceptadas = []


// Creamos un array vacío que contendra las transacciones que no hayan sido validadas:
let transaccionDenegadas = []




//====================================================================================================
// CREAMOS ARRAY ENCARGADO DE SOLICITAR, VALIDAR Y GUARDAR LOS REGISTROS EN SU ARRAY CORRESPONDIENTE:
//====================================================================================================
/**
 * //comentario largo
 * @param String
 * @returns {arrays} 3 arrays que devuelven arreglos con los registros 
 * //comentaio corto
 */
function recolectarDatos(){
    //------------------------------------------------------------------------------------------
    // Abrimos el while principal, encargado de contener las solicitudes y sus debidos procesos:
    //------------------------------------------------------------------------------------------
    while (true) {

        // Creamos los datos sin definir,  para poder hacer uso de ellos fuera de los ciclos en los cuales se aplicaran sus valores respectivos.
        let id, cliente, tipo, monto, autorizado;


        try {

            //==========================================================================================
            // CREAMOS ARRAY ENCARGADO DE SOLICITAR, VALIDAR Y GUARDAR LOS REGISTROS EN SU ARRAY CORRESPONDIENTE:
            //==========================================================================================


            // 1. Solicita y valida el valor "id"
            while (true) {
                id = parseInt(prompt("Ingrese el ID del usuario: "));
                if ( isNaN(id)){
                    console.log("No has ingresado un ID valido, intenta de nuevo.")
                    continue
                }
                break
            }

            // 2. Solicita y valida el valor "cliente"
            while (true) {
                cliente = prompt("Ingrese el nombre del titular de la cuenta: ");
                if ( !isNaN(cliente)){
                    console.log("El nombre esta escrito de forma incorrecta, por favor verifica y vuelve a digitarlo.")
                    continue
                }
                break
            }

            // 3. Solicita y valida el valor "tipo"
            while (true) {
                tipo = prompt("Ingrese el tipo de movimiento que desea realizar (deposito | retiro | transferencia): ").toLowerCase().trim();
                if ( tipo !== "deposito" && tipo !== "retiro" && tipo !== "transferencia"){
                    console.log("El movimiento seleccionado no se encuentra en las opciones validas. Vuelva a ingresarlo.")
                    continue
                }
                break
            }

            // 4. Solicita y valida el valor "monto"
            while (true) {
                monto = parseFloat(prompt("Ingrese el el monto: "));
                if ( monto <= 0){
                    console.log("El monto no puede ser menor o igual a 0. Ingrese un valor valido mayor a 0.")
                    continue
                } else if ( isNaN(monto)){
                    console.log("El monto ingresado no es un numero. Ingrese un valor valido.")
                    continue
                }
                break
            }

            while (true) {
                    autorizado = prompt("Autoriza el movimiento? (si / no): ");
                    if ( autorizado !== "si" && autorizado !== "no" ){
                        console.log("No ha seleccionado una opcion clara. Ingrese de nuevo.")
                        continue
                    } else if ( autorizado == "si"){
                        autorizado = true
                    } else {
                        autorizado = false
                    }
                break
            }
    

            
            //========================================================
            // 1. AGREGAMOS LOS DATOS RECOLECTADOS AL ARRAY PRINCIPAL
            //========================================================
 
            datosTransaccion.push({
                id,
                cliente,
                tipo,
                monto,
                autorizado
            });

            //=====================================================================================
            // 2. AGREGAMOS LOS DATOS RECOLECTADOS AL ARRAY DE TRANSACCIONES ACEPTADAS Y DENEGADAS
            //=====================================================================================

            if (autorizado == true ){
                transaccionesAceptadas.push({
                id,
                cliente,
                tipo,
                monto,
                autorizado
            });
            } else if (autorizado == false ){
                transaccionDenegadas.push({
                id,
                cliente,
                tipo,
                monto,
                autorizado
            });
            }


            //================================================
            // PREGUNTAMOS SI DESEA AGREGAR OTRA TRANSACCION
            //================================================

            // Creamos la variable para poder aplicarla fuera del while
            let repetir;

            // Pregunta si desea agregar otra transaccion
            while (true) {
                repetir = prompt("¿Desea agregar otro cliente? (si/no)").toLowerCase().trim();
                 if ( repetir !== "si" && repetir !== "no"){
                    console.log("Valor no valido, digite de nuevo")
                    continue;
                } 
                break
            }

            // Si no desea continuar, se rompe el ciclo
            if ( repetir == "no"){
                    break;
                } 

        } catch (error) {
            console.log("Se ha presentado el error: ", error.message);
        }

    }

    
    return {
        datosTransaccion,
        transaccionDenegadas,
        transaccionesAceptadas
    }


    
}

//=================================================================================
// CREAMOS FUNCION PARA CONSEGUIR EL RESULTADO QUE SE MOSTRARA LOS DATOS DE SALIDA
//=================================================================================
/**
 * @param {Array<string>} arrayCompleto - Array de objetos con registros de dinero
 * @param {Array<string>} arrayTrue - Array de objetos con registros autorizados por true
 * @param {Array<string>} arrayFalse - Array de objetos con registros no autorizados por false
 */
function datosDeSalida (arrayCompleto, arrayTrue, arrayFalse) {

    let transRegistradas, transValidas, transDenegadas;
    // Hayamos el numero de transacciones procesadas
    if ( arrayCompleto.length > 0 ){
        transRegistradas = arrayCompleto.length
    } else {
        transRegistradas = "No hay registros."
    }

    // Hayamos el numero de transacciones validadas
    if ( arrayCompleto.length > 0 ){
        transValidas = arrayTrue.length
    } else {
        transValidas = "No hay registros."
    }

    // Hayamos el total de transacciones rechazadas
    if ( arrayCompleto.length > 0 ){
        transDenegadas = arrayFalse.length
    } else {
        transValidas = "No hay registros."
    }

    
    // Hayamos el total de deposito:
    

    // Creamos variables inicales vacias
    let depositoMonto = 0 
    let retiroMonto = 0 
    let TransaccionMonto = 0;

    // Confirma los montos totales de los montos los cuales han sido autorzados
    for (const element of arrayCompleto) {
      if (element.tipo == "deposito" && element.autorizado == true) {
        depositoMonto =+ element.monto
      } else if (element.tipo == "retiro" && element.autorizado == true){
        retiroMonto =+ element.monto
      } else if (element.tipo == "transferencia" && element.autorizado == true){
        TransaccionMonto =+ element.monto
      }
    }

    return {
        transRegistradas,
        transValidas,
        transDenegadas,
        depositoMonto,
        retiroMonto,
        TransaccionMonto
    }
}




//===============================
// SITIO PARA EXPORTAR FUNCIONES
//===============================
export { recolectarDatos, datosDeSalida }

