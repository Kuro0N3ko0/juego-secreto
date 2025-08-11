let numeroSecreto = 0;
let intentos = 0;
let ListaNumeroSorteado = [];
let Maxnumerogenerado = 100;


function CondicionesIniciales() {
    asignarTextoElemento('h1','Juego del número secreto!');
    asignarTextoElemento('p',`Indica un número del 1 al ${Maxnumerogenerado}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
    
    console.log(numeroSecreto);
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * Maxnumerogenerado) + 1;
    console.log(numeroGenerado); 
    console.log(ListaNumeroSorteado);
    // si sorteamos todos los numeros, reiniciar el juego
    if (ListaNumeroSorteado.length === Maxnumerogenerado) {
        asignarTextoElemento('p', 'Todos los números han sido sorteados. Reinicia el juego.');
        reiniciaJuego();
        return;
    } else{
    // si el numero generado esta incluido en la lista, generar otro numero
        if (ListaNumeroSorteado.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            ListaNumeroSorteado.push(numeroGenerado);
            return numeroGenerado;
        }
    }

}

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
   
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `¡Acertaste! el numero en ${intentos} ${intentos === 1 ? 'Vez' : 'veces'}. El número secreto era ${numeroSecreto}.`);
        document.getElementById('reiniciar').removeAttribute('disabled');  // Habilitar el botón de reinicio
    } else {
        //El usuario no acerto
        if (numeroDeUsuario > numeroSecreto) {
        asignarTextoElemento('p', 'El número secreto es menor');
        } else {
        asignarTextoElemento('p', 'El número secreto es mayor');
        }
        intentos++;
        LimpiarCaja();
    }
    return;
}

function LimpiarCaja() { // Limpiar la caja de texto
    document.getElementById('valorUsuario').value = '';

} 

function reiniciaJuego() { 
    // limpiar juego
    LimpiarCaja();
    // indicar mensaje de intervalos de numeros
    //generar numero aleatorio
    //condiciones iniciales
    CondicionesIniciales();
    //habilitar el boton de reinicio
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}


CondicionesIniciales();