// EJERCICIO 1: Suma, resta, multiplicación, división, módulo, potencia
let a = 10;
let b = 3;
console.log("Suma:", a + b);
console.log("Resta:", a - b);
console.log("Multiplicación:", a * b);
console.log("División:", a / b);
console.log("Módulo:", a % b);
console.log("Potencia:", a ** b);

// EJERCICIO 2: Áreas de figuras
let lado = 4;
let base = 5;
let altura = 3;
let radio = 2;
console.log("Área cuadrado:", lado * lado);
console.log("Área rectángulo:", base * altura);
console.log("Área triángulo:", (base * altura) / 2);
console.log("Área círculo:", Math.PI * radio * radio);

// EJERCICIO 3: Promedio de notas
let ingles = 8;
let matematicas = 6;
let lengua = 9;
let promedio = (ingles + matematicas + lengua) / 3;
console.log("Promedio:", promedio);
if (promedio >= 7) {
  console.log("Aprueba");
} else {
  console.log("Reprueba");
}

// EJERCICIO 4: Clasificación de notas
if (promedio === 10) {
  console.log("Satisfactorio (beca) y aprueba");
} else if (promedio >= 8 && promedio <= 9) {
  console.log("Muy buena y aprueba");
} else if (promedio >= 7 && promedio < 8) {
  console.log("Buena y aprueba");
} else {
  console.log("Regular y reprueba");
}

// EJERCICIO 5: Área y perímetro de figuras + hipotenusa
console.log("Perímetro cuadrado:", 4 * lado);
console.log("Perímetro rectángulo:", 2 * (base + altura));
let hipotenusa = Math.sqrt(base ** 2 + altura ** 2);
console.log("Hipotenusa triángulo:", hipotenusa);
console.log("Perímetro círculo:", 2 * Math.PI * radio);

// EJERCICIO 6: Tabla de multiplicar
let numero = 5;
for (let i = 1; i <= 10; i++) {
  console.log(numero + " x " + i + " = " + numero * i);
}

// EJERCICIO 7: Mostrar un arreglo
let arreglo = [1, 2, 3, 4, 5];
console.log("Arreglo:", arreglo);

// EJERCICIO 8: Función verificarPar
function verificarPar(num) {
  if (num % 2 === 0) {
    console.log(num + " es par");
  } else {
    console.log(num + " es impar");
  }
}
verificarPar(7);

// EJERCICIO 9: Arreglo de frutas
let frutas = ["Manzana", "Banana", "Naranja", "Pera", "Uva"];
frutas.forEach(f => console.log(f));

// EJERCICIO 10: Arreglo de números y suma total
let numeros = [2, 4, 6, 8, 10];
let suma = 0;
for (let n of numeros) {
  suma += n;
}
console.log("Suma total:", suma);

// EJERCICIO 11: Buscar estudiante en lista
let estudiantes = ["Ana", "Luis", "Pedro", "Maria", "Jose"];
let buscado = "Pedro";
if (estudiantes.includes(buscado)) {
  console.log(buscado + " está en la lista");
} else {
  console.log(buscado + " no está en la lista");
}

// EJERCICIO 12: Número mayor en arreglo
let nums = [3, 9, 1, 7, 5];
let mayor = Math.max(...nums);
console.log("Número mayor:", mayor);

// EJERCICIO 13: Mostrar arreglo en orden inverso
let lista = [10, 20, 30, 40];
console.log("Orden inverso:", lista.reverse());
