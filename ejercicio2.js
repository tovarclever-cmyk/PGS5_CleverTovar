// 1. Definición de la función
function sumarYComparar(primerNumero, segundoNumero) {
  const resultado = primerNumero + segundoNumero;

  if (resultado > 10) {
    console.log('mayor');
  } else if (resultado === 10) {
    console.log('es igual a 10');
  } else {
    console.log('menor');
  }

  return resultado;
}

// 2. Pruebas para ver el funcionamiento en la terminal
console.log("--- Ejecutando pruebas ---");
sumarYComparar(5, 8);  // Imprime: mayor
sumarYComparar(5, 5);  // Imprime: es igual a 10
sumarYComparar(2, 3);  // Imprime: menor
