function sumarYComparar(primerNumero, segundoNumero) {
  const resultado = primerNumero + segundoNumero;

  if (resultado > 10) {
    console.log('mayor');
  } else {
    console.log('menor');
  }

  return resultado;
}

// Uso de la función
const valor = sumarYComparar(8, 5);
console.log(valor);
