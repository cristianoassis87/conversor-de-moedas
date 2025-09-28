const convertButton = document.querySelector(".convert-button") // mapeia o button//
const currencyselect = document.querySelector(".currency-select")

function convertValue() {

  const inputCurrencyValue = document.querySelector(".input-currency").value // mapeia o impate e pega o valor//
  const currencytoconvertvalue = document.querySelector(".currency-value-to-convert") // valor em rel//
  const currencyconverted = document.querySelector(".currency-value")




  const DolarToDay = 5.5
  const eurotoday = 8.4


  if (currencyselect.value == "dolar") {    // esse == o 1º significa igula, o 2º sigmifica comparação, ode "dolar" 
  // é o valor verdadeiro e se não for dolar é falso e o comnado não vai atuar// 
    

    currencyconverted.innerHTML = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "usd",

    }).format(inputCurrencyValue / DolarToDay)

  }

  if (currencyselect.value == "euro") {

    currencyconverted.innerHTML = new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR",
    }).format(inputCurrencyValue / eurotoday)


  }


  currencytoconvertvalue.innerHTML = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",

  }).format(inputCurrencyValue)


}

function changeCurrency(){

  const currencyName = document.getElementById ("currency-name")
  const currencyimage =document.querySelector (".currency-img")

if (currencyselect.value == "dolar") {
  currencyName.innerHTML = "dólar americano"
  currencyimage.src="./assets/eua.png"



}

if (currencyselect.value == "euro") {
  currencyName.innerHTML = "Euro"
  currencyimage.src="./assets/euro.png" // imagem pode lterar no js basta especificar sem precisar do innerHTML
  //apesar de ser uma const, é ´permitido porque só esta sendo trocado um ityem dentro da imagem//


   

}

convertValue()  // uma função pode ser chamada assim tambem//

}

currencyselect.addEventListener("change", changeCurrency)
convertButton.addEventListener("click", convertValue) // evento fica de olho no click do button, botao 
// clicado chama a função convertValue //

