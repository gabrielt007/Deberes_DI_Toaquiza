//Ejercicio 28

console.log("IF-ELSE anidado. Página: 28")
let edad = 70;
if (edad < 18) {
    console.log("Es menor de edad")
}else{
    if(edad<69){
        console.log("Eres adulto")
    }else{
        console.log("Eres un adulto mayor")
    }
}

edad = parseInt(prompt("Ingrese su edad: "))
if (edad < 18) {
    console.log("Es menor de edad")
}else{
    if(edad<69){
        console.log("Eres adulto")
    }else{
        console.log("Eres un adulto mayor")
    }
}

//Ejercicio 29

let nota = parseFloat(prompt("Ingrese la nota: "))

if (nota <= 4 && nota >= 1) {
    console.log("Insuficiente")
} else if (nota <= 6 && nota >= 5) {
    console.log("Regular")
}else if (nota <= 8 && nota >= 7) {
    console.log("Bueno")
}else if (nota <= 10 && nota >= 9) {
    console.log("Excelente")
}else {
    console.log("Nota Invalida")
}

//Ejercicio 30 

let tipoFruta=prompt("Ingrese el tipo de fruta(Narajas, Manzanas, Fresas): ")
switch (tipoFruta) {
    case "Naranjas":
        console.log("Las Narajas cuestan $5")
        break;
    case "Manzanas":
        console.log("Las Manzanas cuestan $10")
        break;
    case "Fresas":
        console.log("Las Fresas cuestan $15")
        break;
    default:
        console.log("No tenemos esa fruta", tipoFruta)
        break;
}

//Ejercicio 31

let numUno = parseInt(prompt("Ingrese un numero entero: "));
let numDos = parseInt(prompt("Ingrese un numero entero: "));
console.log("1. Suma");
console.log("2. Resta");
console.log("3. Multiplicacion");
console.log("4. Division");
console.log("5. Modulo");
console.log("6. Potencia");

let opcionOperciones = parseInt(prompt("Ingrese una opción (1-6): "));

switch (opcionOperciones) {
    case 1:
        console.log("Suma: ", numUno + numDos);
        break;
    case 2:
        console.log("Resta: ", numUno - numDos);
        break;
    case 3:
        console.log("Multiplicacion: ", numUno * numDos);
        break;
    case 4:
        console.log("Division: ", numUno / numDos);
        break;
    case 5:
        console.log("Modulo: ", numUno % numDos);
        break;
    case 6:
        console.log("Potencia: ", numUno ** numDos);
        break;
    default:
        console.log("Error. Opcion no encontrada");
        break;
}

//Ejercicio 32

let i = 0;
let sumaVector = 0;
let v = [1, 2, 3 , 4];
while (i < v.length) {
    sumaVector += v[i];
    i++;
}
console.log(sumaVector);

//Ejercicio 34

console.log("WHILE y DO-WHILE. Página: 34");
do {
    let numUno = 0;
    let numDos = 1;
    console.log("Que operacion desea hacer?");
    console.log("1.Suma");
    console.log("2.Resta")
    console.log("3.Multiplicacion");
    console.log("4.Division");
    console.log("5.Modulo");
    console.log("6.potencia");
    console.log("0.Salir");
    opc=parseInt(prompt("Elija una opcion: "));

    if (opc != 0) {
        numUno = parseInt(prompt("Ingrese un numero entero: "));
        numDos = parseInt(prompt("Ingrese un numero entero: "));
    }
    
    switch (opc) {
        case 0:
            console.log("Saliendo..");
            break;
        case 1:
            console.log("Suma: ", numUno + numDos);
            break;
        case 2:
            console.log("Resta: ", numUno - numDos);
            break;
        case 3:
            console.log("Multiplicacion: ", numUno * numDos);
            break;
        case 4:
            if (numDos == 0) {
                console.log("Division imposible. Divisor igual a 0.");
            } else {
                console.log("Division: ", numUno / numDos); 
            }
            break;
        case 5:
            console.log("Modulo: ", numUno % numDos);
            break;
        case 6:
            console.log("Potencia: ", numUno ** numDos);
            break;
        default:
            console.log("Error. Opcion no encontrada");
            break;
    }
} while (opc!=0);

//Ejercicio 35

let result = '';
let i = 0;

do {
    i += 1;
    result += i;
} while (i < 5);

console.log(result);

//Ejercicio 36

let suma = 0;
let continuar = "";
do {
    let num = parseFloat(prompt("Ingrese un numero: "));
    continuar = prompt("Desea continuar?(si/no): ").toLowerCase();
    suma += num;
    while (continuar !== "si" && continuar !== "no") {
        console.log("Error. Por favor ingrese si o no.");
        continuar = prompt("Desea continuar?(si/no): ").toLowerCase();
    }
} while (continuar === "si");
console.log("La suma es: ", suma);

let password = "";
let ingreso = "";
do {
    password = prompt("Establezca su contrasena: ");
    if (password.length < 6) {
        console.log("Error.La contrasena debe tener almenos 6 caracteres.");
    }
} while (password.length < 6);
do {
    ingreso = prompt("Ingrese su contrasena: ");
    if (ingreso !== password) {
        console.log("Error. Las contrasenas no coinciden, vuelva a intentarlo")
    }
} while (ingreso !== password);

//Ejercicio 37

const pasos = 5;
for (let paso = 0; paso <= pasos; paso++) {
    console.log("Estoy dando el siguiente paso: " + paso);
}

let sumaVector = 0;
let v = [1,2,3,4];
for (let i = 0; i < v.length; i++) {
    sumaVector = v[i];
}
console.log("Suma vector: ", sumaVector);

//Ejercicio 38

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

for (let i = 2; i <= 20; i += 2) {
    console.log(i);
}

let sumaTotal = 0;
for (let i = 1; i <= 100; i++) {
    sumaTotal += i;
}
console.log("La suma del 1 al 100 es: ", sumaTotal);

let sumaNumeros = 0;
for (let i = 1; i <= 5; i++) {
    let numero = parseFloat(prompt("Ingrese el numero " + i + ": "));
    sumaNumeros += numero;
}
let promedio = sumaNumeros / 5;
console.log("El promedio es: ", promedio);

let tabla = parseInt(prompt("Ingrese el numero de la tabla que desea ver: "));
for (let i = 1; i <= 10; i++) {
    console.log(tabla + " x " + i + " = " + (tabla * i));
}

let palabra = prompt("Ingrese una palabra: ").toLowerCase();
let contadorVocales = 0;
for (let i = 0; i < palabra.length; i++) {
    if (palabra[i] === 'a' || palabra[i] === 'e' || palabra[i] === 'i' || palabra[i] === 'o' || palabra[i] === 'u') {
        contadorVocales++;
    }
}
console.log("La palabra tiene " + contadorVocales + " vocales");

let sumaPositivos = 0;
let contador = 0;
for (let i = 0; i < 10; i++) {
    let num = parseFloat(prompt("Ingrese un numero positivo: "));
    if (num < 0 || isNaN(num)) {
        console.log("Error. Ingrese solo numeros positivos.");
        i--;
    } else {
        sumaPositivos += num;
        contador++;
    }
}
console.log("La suma total es: ", sumaPositivos);

let texto = prompt("Ingrese un texto: ");
let textoInvertido = "";
for (let i = texto.length - 1; i >= 0; i--) {
    textoInvertido += texto[i];
}
console.log("Texto invertido: ", textoInvertido);

//Ejercicio 39

let palabraContar = prompt("Ingrese una palabra: ").toLowerCase();

let letras = {};//es un objeto pero lo usuaremos como si fuera un diccionario, letras{"a": 1, "b": 2...}
for (let i = 0; i < palabraContar.length; i++) {
    let letra = palabraContar[i];
    if(letras[letra]){
        letras[letra]++;
    }else{
        letras[letra] = 1;
    }
}
console.log(letras);

//Ejercicio 41

let tamano = parseInt(prompt("Ingrese el tamano del cuadrado: "));
for (let i = 0; i < tamano; i++) {
    let linea = "";
    for (let j = 0; j < tamano; j++) {
        linea += "* ";
    }
    console.log(linea);
}

let altura = parseInt(prompt("Ingrese la altura del triangulo: "));
for (let i = 0; i <= altura; i++) {
    let linea = "";
    for (let j = 0; j < i; j++) {
    }
    console.log(linea);
}

//Ejercicio 46

let altura = parseInt(prompt("Ingrese la altura del triangulo: "));
for (let i = 0; i <= altura; i++) {//hace la fila con la altura indicada
    let linea = "";
    for (let j = 0; j < i; j++) {//crece hasta donde i esta, para hacer el efecto de crecimiento, si i=2 j ira j=0, j=1, j=2 y en cda uno agrega un asterisco
        linea += "* ";
    }
    console.log(linea);//imprime la linea con asteriscos
}

//Ejercicio 48

let cadena = "Hola Mundo";
console.log("Longitud: " + cadena.length);
console.log("Subcadena: " + cadena.substring(0, 4));
console.log("Mayusculas: " + cadena.toUpperCase());
console.log("Concatenar: " + cadena.concat(" JavaScript"));
console.log("Dividir: " + cadena.split(" "));
console.log("Indice de Mundo: " + cadena.indexOf("Mundo"));
console.log("Slice: " + cadena.slice(0, 4));
console.log("Reemplazar: " + cadena.replace("Mundo", "JavaScript"));
console.log("Incluye Hola: " + cadena.includes("Hola"));

//Ejercicio 54

let numeros = [10, 34, 15, 20];
console.log("Array original: " + numeros);
console.log("Pop (elimina ultimo): " + numeros.pop());
console.log("Array despues de pop: " + numeros);
numeros.push(25);
console.log("Push (agrega 25): " + numeros);
numeros.sort();
console.log("Sort (ordenar): " + numeros);
numeros.reverse();
console.log("Reverse (invertir): " + numeros);

numeros.forEach(numero => {
    console.log("Elemento for-each ", numero);
});
numeros.splice(1,2,[3,4]);
console.log("Splice (reemplazar elementos en un indice): " + numeros);

//Ejercicio 55

console.log("Arreglo original: ", colores);
console.log("Arreglo original longitud: ", colores.length);
console.log("Arreglo pop: ", colores.pop());
console.log("Arreglo pop length: ", colores.length);
console.log("Forzar la logitud del arreglo a: ", colores.length=3);
console.log("Arreglo forzado: ", colores);

//Ejercicio 56

let coloresArray = ["rojo", "azul", "verde"];
coloresArray[coloresArray.length] = "amarillo";
console.log("Agregar amarillo: " + coloresArray);

//Ejercicio 59

let coloresPila = ["rojo", "azul", "verde"];
coloresPila.push("negro", "blanco");
console.log("Despues de push: " + coloresPila);

//Ejercicio 60

let coloresPop = ["rojo", "azul", "verde", "negro", "blanco"];
console.log("Elemento eliminado: " + coloresPop.pop());
console.log("Array despues de pop: " + coloresPop);

//Ejercicio 61

let coloresShift = ["rojo", "azul", "verde", "amarillo"];
console.log("Elemento eliminado del inicio: " + coloresShift.shift());
console.log("Array despues de shift: " + coloresShift);

let coloresUnshift = ["azul", "verde", "amarillo"];
console.log("Nueva longitud: " + coloresUnshift.unshift("naranja"));
console.log("Array despues de unshift: " + coloresUnshift);

//Ejercicio 62

let coloresReverse = ["rojo", "azul", "verde", "amarillo"];
coloresReverse.reverse();
console.log("Array invertido: " + coloresReverse);

let coloresSort = ["rojo", "azul", "verde", "amarillo"];
coloresSort.sort();
console.log("Array ordenado: " + coloresSort);

//Ejercicio 63

let numerosJoin = [1, 2, 3];
let textoJoin = numerosJoin.join("-");
console.log("Array unido con guion: " + textoJoin);

let nombres = ["Jose", "Pedro", "Maria"];
let edades = [18, 20, 19];
let personas = nombres.concat(edades);
console.log("Arrays concatenados: " + personas);

//Ejercicio 64

let coloresSlice = ["amarillo", "naranja", "azul", "rojo", "verde"];
console.log("Slice (1,3): " + coloresSlice.slice(1, 3));
console.log("Slice (2): " + coloresSlice.slice(2));

//Ejercicio 65

let coloresSplice1 = ["amarillo", "naranja", "azul", "rojo", "verde"];
console.log("Elementos eliminados: " + coloresSplice1.splice(0, 2));
console.log("Array despues de splice: " + coloresSplice1);

let coloresSplice2 = ["amarillo", "naranja", "azul", "rojo", "verde"];
console.log("Resultado: " + coloresSplice2.splice(1, 0, "Pepe"));
console.log("Array despues de insertar: " + coloresSplice2);

//Ejercicio 66

let coloresSplice3 = ["amarillo", "naranja", "azul", "rojo", "verde"];
coloresSplice3.splice(2, 1, "morado", "violeta");
console.log("Array despues de reemplazar: " + coloresSplice3);

let persona = {
    nombre: "Gabriel",
    edad: 25,
    ciudad: "Quito",
    saludar: function() {
        return "Hola, mi nombre es " + this.nombre;
    }
};
console.log("Nombre: " + persona.nombre);
console.log("Edad: " + persona["edad"]);
console.log(persona.saludar());
