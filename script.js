document.getElementById("calcolo").addEventListener("click", function (event) {

    event.preventDefault();


    const distanzaEl = document.getElementById("distanza-km");
    const etàEl = document.getElementById("età");
    const minore18_El = document.getElementById("minore-di-18");
    const compresa18e65_El = document.getElementById("tra-18-e-65");
    const maggiore65_El = document.getElementById("più-di-65");

    const distanza = parseInt(distanzaEl.value);


    let prezzoBiglietto = distanza * 0.21;
    let calcoloScontoMinorenni = prezzoBiglietto * 20 / 100;
    let scontoMinorenni = prezzoBiglietto - calcoloScontoMinorenni;

    let calcoloScontoOver65 = prezzoBiglietto * 40 / 100;
    let scontoOver65 = prezzoBiglietto - calcoloScontoOver65;

   if (etàEl.value == "minore-di-18") {


        minore18_El.textContent = scontoMinorenni;
    }



})