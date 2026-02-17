/**El polimorfismo es una técnica en la programación orientada a objetos que permite que los objetos de diferentes 
 * clases respondan a un mismo mensaje de diferentes maneras. 
 * 
 * El encapsulamiento es un concepto esencial en la programación orientada a objetos que se refiere a la capacidad 
 * de ocultar el estado interno de un objeto y restringir el acceso a sus propiedades y métodos. En otras palabras,
 *  el encapsulamiento nos permite agrupar datos y funciones relacionadas en una sola entidad, lo que proporciona 
 * una mayor cohesión y modularidad al código.

 * Se muestra cómo múltiples condicionales pueden ser reemplazados por clases con comportamiento propio, aplicando
 polimorfismo.
 *  */


function calcularArea(tipo, valor1, valor2) {
    if (tipo === "cuadrado") {
        return valor1 * valor1;
    }
    if (tipo === "rectangulo") {
        return valor1 * valor2;
    }
}

class figura {
    calcularArea() {
        throw new Error("Este método debe ser implementado por las subclases");
    }
}

class Cuadrado extends figura {
    constructor(lado) {
        super();
        this.lado = lado;
    }
    calcularArea() {
        return this.lado * this.lado;
    }


}
    class Rectangulo extends figura {
        constructor(base, altura) {
            super();
            this.base = base;
            this.altura = altura;
        }
        calcularArea() {
            return this.base * this.altura;
        }
    }