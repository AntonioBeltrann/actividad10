class Conversor {

  constructor(montoIngresado, monedaElegida) {
    this.montoIngresado = montoIngresado;  // Cantidad en pesos
    this.monedaElegida = monedaElegida;    // Moneda seleccionada

    this.valoresCambio = { 
      usd: 0.056, 
      eur: 0.052, 
      cad: 0.077, 
      brl: 0.29 
    };

    // Símbolos de las monedas
    this.simboloMoneda = { 
      usd: "$", 
      eur: "€", 
      cad: "C$", 
      brl: "R$" 
    };
  }

  // Calcula el resultado multiplicando la cantidad por el valor de la moneda
  obtenerResultado() {
    return (this.montoIngresado * this.valoresCambio[this.monedaElegida]).toFixed(2);
  }

  // Retorna una cadena con el resultado final formateado
  mostrarResultado() {
    return `Total:${this.simboloMoneda[this.monedaElegida]}${this.obtenerResultado()}`;
  }
}

// Evento: Detecta el clic en cualquiera de los botones
document.querySelectorAll("#botonesMoneda button").forEach(boton => {

  boton.addEventListener("click", () => {

    // Obtiene el valor ingresado en el input (convertido a número)
    const cantidadMXN = parseFloat(document.getElementById("cantidad").value);

    // Obtener la moneda desde el texto del botón
    const tipoMoneda = boton.innerText.toLowerCase();

    // Crea un objeto de la clase y realiza la conversión
    const nuevoConversor = new Conversor(cantidadMXN, tipoMoneda);

    // Imprime el resultado en pantalla
    document.getElementById("resumen").innerHTML = nuevoConversor.mostrarResultado();
  });

});


// ------------------- CLASE IMC ------------------- //
class AnalizadorIMC {

  constructor(kilos, alturaCm) {
    this.kilos = kilos;
    this.alturaMetros = alturaCm / 100;
  }

  obtenerIMC() {
    return (this.kilos / (this.alturaMetros ** 2)).toFixed(1);
  }

  obtenerEstado() {
  const valor = this.obtenerIMC();

  if (valor < 18.5) {
    return "Bajo peso";
  } 
  if (valor < 25) {
    return "Normal";
  } 
  if (valor < 30) {
    return "Sobrepeso";
  }
  return "Obesidad";
}

  generarTexto() {
    return `IMC: ${this.obtenerIMC()}<br>
            Estado: ${this.obtenerEstado()}`;
  }
}

document.getElementById("formIMC").addEventListener("submit", (e) => {
  e.preventDefault();

  const valorPeso = parseFloat(document.getElementById("peso").value);
  const valorAltura = parseFloat(document.getElementById("altura").value);

  const imcUsuario = new AnalizadorIMC(valorPeso, valorAltura);
  document.getElementById("salida").innerHTML = imcUsuario.generarTexto();
});