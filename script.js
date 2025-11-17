//Introduzione

//collego il button creato nell'html ad un EventListener
document.getElementById("calcolo").addEventListener("click", function (event) {

    event.preventDefault(); //previene (annulla) un'azione predefinita dell'evento


    //associo a delle variabili degli elementi presi per id dall'html
    const distanzaEl = document.getElementById("distanza-km");
    const etàEl = document.getElementById("età");
    const eventualiSconti = document.getElementById("calcolo-eventuali-sconti");

    const distanza = parseInt(distanzaEl.value);


    //creo variabili anche per eventuali sconti
    let prezzoBiglietto = distanza * 0.21;

    let calcoloMinorenni = prezzoBiglietto * 20 / 100;
    let scontoMinorenni = prezzoBiglietto - calcoloMinorenni;

    let calcoloOver65 = prezzoBiglietto * 40 / 100;
    let scontoOver65 = prezzoBiglietto - calcoloOver65;


    //Svolgimento

    //creo una condizione che verifica quale età sia selezionata, ed in base a quello stampa i relativi przzi/sconti
    if (etàEl.value == "minore-di-18") { //minore di 18 anni

        eventualiSconti.innerHTML = "Il prezzo non scontato è: " + prezzoBiglietto.toFixed(2) + "€" + " "
            + " Abbiamo applicato uno sconto di: " + calcoloMinorenni.toFixed(2) + "€" + " "
            + "<br>Il prezzo che paghi è: </br>" + scontoMinorenni.toFixed(2) + "€";
    }

    else if (etàEl.value == "tra-18-e-65") {//compresa tra 18 e 65 anni


        eventualiSconti.textContent = "Il prezzo che paghi è: " + prezzoBiglietto.toFixed(2) + "€";
    }

    else if (etàEl.value == "più-di-65") {//maggiore di 65 anni


        eventualiSconti.innerHTML = "Il prezzo che paghi è: " + scontoOver65.toFixed(2) + "€"
            + " Abbiamo applicato uno sconto di: " + calcoloOver65.toFixed(2) + "€"
            + "<br>Prezzo non scontato: </br>" + prezzoBiglietto.toFixed(2) + "€";
    }


})