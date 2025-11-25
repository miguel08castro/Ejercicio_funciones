
/* triangulo solucion*/
function triangulo() {
    let a = parseFloat(document.getElementById("ladoA").value);
    let b = parseFloat(document.getElementById("ladoB").value);
    let c = parseFloat(document.getElementById("ladoC").value);
    let base = parseFloat(document.getElementById("base").value);
    let altura = parseFloat(document.getElementById("altura").value);

    let perimetro = a + b + c;
    let area = (base * altura) / 2;

    document.getElementById("perimetro").innerHTML = perimetro;
    document.getElementById("area").innerHTML = area;
}
/* paralelogramo solucion*/
function paralelogramo() {
    let a = parseFloat(document.getElementById("ladoA").value);
    let b = parseFloat(document.getElementById("ladoB").value);
    let base = parseFloat(document.getElementById("base").value);
    let altura = parseFloat(document.getElementById("altura").value);

    let perimetro = 2 * (a + b);
    let area = base * altura;

    document.getElementById("perimetro").innerHTML = perimetro;
    document.getElementById("area").innerHTML = area;
}
/*rectangulo solucion*/
function rectangulo() {
    let base = parseFloat(document.getElementById("base").value);
    let altura = parseFloat(document.getElementById("altura").value);

    let perimetro = 2 * (base + altura);
    let area = base * altura;

    document.getElementById("perimetro").innerHTML = perimetro;
    document.getElementById("area").innerHTML = area;
}
/* cuadrado*/
function Cuadrado() {
    let lado = parseFloat(document.getElementById("lado").value);

    let perimetro = 4 * lado;
    let area = lado * lado;

    document.getElementById("perimetro").innerHTML = perimetro;
    document.getElementById("area").innerHTML = area;
}
/*ROMBO SOLUCION*/
function calcularRombo() {

    let D = document.getElementById("D").value ;
    let d = document.getElementById("d").value ;
    let L = document.getElementById("L").value ;

    const area = Math.round((D * d) / 2);
    const perimetro = Math.round(4 * L);

    document.getElementById("area").innerHTML = area;
    document.getElementById("perimetro").innerHTML = perimetro;
}
/*COMETA DELTOIDE*/
function cometa() {

    let D = document.getElementById("D").value ;
    let d = document.getElementById("d").value ;
    let a = document.getElementById("a").value ;
    let b = document.getElementById("b").value ;

    let area = Math.round((D * d) / 2);
    let perimetro = Math.round(2 * (a + b));

    document.getElementById("area").innerHTML = area;
    document.getElementById("perimetro").innerHTML = perimetro;
}
/* TRAPECIO*/
function Trapecio() {

    let B = Number(document.getElementById("B").value);
    let b = Number(document.getElementById("b").value);
    let h = Number(document.getElementById("h").value);
    let l1 = Number(document.getElementById("l1").value);
    let l2 = Number(document.getElementById("l2").value);

    let area = Math.round(((B + b) * h) / 2);
    let perimetro = Math.round(B + b + l1 + l2);

    document.getElementById("area").value = area;
    document.getElementById("perimetro").value = perimetro;
}
/*circulo*/
function circulo() {

    let r = Number(document.getElementById("radio").value);

    let area = Math.round(Math.PI * (r * r));
    let perimetro = Math.round(2 * Math.PI * r);

    document.getElementById("area").value = area;
    document.getElementById("perimetro").value = perimetro;
}








