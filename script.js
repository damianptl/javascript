
let getal = 0;

function verhoogGetal() {
    getal++;

    if (getal === 10) {
        getal = 0;
    }

    document.getElementById("getal").innerHTML = getal;
}
