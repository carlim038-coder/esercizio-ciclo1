let input = prompt("Inserisci il numero:");
let num = Number(input);

if (isNaN(num)) {
    alert("Per favore, inserisci un numero valido.");
} else {
    // Il ciclo parte da 1 e arriva a 10
    for (let i = 1; i <= 10; i++) {
        console.log(num * i);
    }
}