//Tipo de datos: Number
//tipo entero y decimal
const entero = 43
const decimal = 3.14

console.log(typeof entero, typeof decimal);

//notacion cientifica
const cientifico = 5e3

//infinitos y los que no son NaN
const infinito = Infinity
const noEsUnNumero = NaN

//operaciones aritmeticas
//suma, resta, multiplicacion, division

const suma = 3 + 4
const resta = 3 - 4
const multiplicacion = 3 * 4
const dvision = 3 / 4

//modulo y exponenciacion

const modulo = 15 % 8
const exponenciacion = 2 ** 3

//precision 
const resultado = 0.1  + 0.2
console.log(resultado);
console.log(resultado.toFixed(1));
console.log(resultado === 0.3);

//operaciones avanzada

const raizCuadrada = Math.sqrt(16)
const valorAbsoluto = Math.abs(-7)
const aleatorio = Math.random()

console.log(raizCuadrada);
console.log(valorAbsoluto);
console.log(aleatorio);

