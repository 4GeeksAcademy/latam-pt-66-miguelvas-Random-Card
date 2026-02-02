const generarCarta = () => {
  const palos = ["♦", "♥", "♠", "♣"];
  const numeros = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

  const numPaloRandom = Math.floor(Math.random() * palos.length);
  const numNumeroRandom = Math.floor(Math.random() * numeros.length);

  const paloRandom = palos[numPaloRandom];

  const paloElement = document.getElementById("palo");
  if (paloRandom === "♦" || paloRandom === "♥") {
    paloElement.classList.add("text-danger");
  } else {
    paloElement.classList.remove("text-danger");
  }

  document.getElementById("card-number").innerText = numeros[numNumeroRandom];
  document.getElementById("card-number2").innerText = numeros[numNumeroRandom];
  document.getElementById("palo").innerText = paloRandom;
};

generarCarta();

const boton = document.getElementById("generate-card");
boton.addEventListener("click", generarCarta);
