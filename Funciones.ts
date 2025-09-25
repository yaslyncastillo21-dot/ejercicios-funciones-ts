
//ejercicio 30 
const dividirEnPalabras = (oracion: string): string[] => oracion.split(" ");
console.log(dividirEnPalabras("Dibujar mientras escuchas música es lo mejor"));

//ejercicio 31
function primerosCincoCaracteres(texto: string): string {
  return texto.substring(0, 5);
}
console.log(primerosCincoCaracteres("Chocomilk")); 

//ejercicio 32
const ultimosCuatro = (texto: string): string => texto.slice(-4);
console.log(ultimosCuatro("Programacion"));

//ejercicio 33
function posicionPalabra(texto: string, palabra: string): number {
  return texto.indexOf(palabra);
}
console.log(posicionPalabra("La pasta es mi comida favorita", "pasta"));
