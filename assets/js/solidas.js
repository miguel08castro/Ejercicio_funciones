function volumenCubo() {
    let lado = parseFloat(document.getElementById("cubo-lado").value);

    let volumen = lado ** 3;

    document.getElementById("res-cubo").innerHTML =
        "El volumen del cubo es: " + volumen;
}
function volumenCilindro() {
    let radio = parseFloat(document.getElementById("cil-radio").value);
    let altura = parseFloat(document.getElementById("cil-altura").value);

    let volumen = Math.PI * (radio ** 2) * altura;

    document.getElementById("res-cilindro").innerHTML =
        "El volumen del cilindro es: " + volumen;
}

function volumenEsfera() {
    let radio = parseFloat(document.getElementById("esf-radio").value);

    let volumen = (4 / 3) * Math.PI * (radio ** 3);

    document.getElementById("res-esfera").innerHTML =
        "El volumen de la esfera es: " + volumen;
}

function volumenCono() {
    let radio = parseFloat(document.getElementById("cono-radio").value);
    let altura = parseFloat(document.getElementById("cono-altura").value);

    let volumen = (1 / 3) * Math.PI * (radio ** 2) * altura;

    document.getElementById("res-cono").innerHTML =
        "El volumen del cono es: " + volumen;
}

function volumenParalelepipedo() {
    const a = parseFloat(document.getElementById("para-lado-a").value) || 0;
    const b = parseFloat(document.getElementById("para-lado-b").value) || 0;
    const h = parseFloat(document.getElementById("para-altura").value) || 0;

    const volumen = a * b * h;
    document.getElementById("res-paralelepipedo").innerHTML = "El volumen del paralelepípedo es: " + volumen.toFixed(2);
}