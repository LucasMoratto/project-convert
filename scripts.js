// Currency exchange rate of the day Currency exchange rate of the day
const USD = 4.87
const EUR = 5.32
const GBP = 6.08

//Get elements from form
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")

// Manipulating amount input to receive numbers
amount.addEventListener("input", () => {
  const hasCharactersRegex = /\D+/g  //regex excluding letters
  amount.value = amount.value.replace(hasCharactersRegex, "")
})

// Catch the event from form
form.onsubmit = (event) => {
  event.preventDefault()

  switch (currency.value) {
    case "USD":
      convertCurrency(amount.value, USD, "US$")
      break
    case "EUR":
      convertCurrency(amount.value, EUR, "€")
      break
    case "GBP": 
      convertCurrency(amount.value, GBP, "£")
      break
  }
}

// Function to convert currency
function convertCurrency(amount, price, symbol) {
  try {
    // Displaying the exchange rate for the selected currency
    description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`

    // Calculating the total amount
    let total = amount * price

    // Checking if the total is a number
    if (isNaN(total)) {
      return alert("Please enter a valid amount.")
    }

    // Formatting the total amount to Brazilian Real
    total = formatCurrencyBRL(total).replace("R$", "")

    // Displaying the total amount in Brazilian Real
    result.textContent = `${total} Reais`
    
    // Applies the class that displays the footer to show the result.
    footer.classList.add("show-result")
  } catch (error) {
    // Remove the footer class by removing it from the screen.
    footer.classList.remove("show-result")

    console.log(error)
    alert("Error to convert currency")
  }
}

// Formatting the currency to Brazilian Real
function formatCurrencyBRL(value) {
  // Using the toLocaleString method to format the currency to Brazilian Real 
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  })
}