  const palos = ["♦", "♥", "♠", "♣"];
  const numPaloRandom = Math.floor(Math.random() * 4) + 1;
  const numeroRandom = Math.floor(Math.random() * 13) + 1;
  const paloRandom = palos[numPaloRandom];
  
//   const cardNumber = document.getElementById("card-number");
//   cardNumber.innerText = numeroRandom;

//   const cardNumber2 = document.getElementById("card-number2");
//   cardNumber2.innerText = numeroRandom;

//   const palo = document.getElementById("palo");
//   palo.innerText = paloRandom;

  console.log(numeroRandom, paloRandom)