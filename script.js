
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const amount = document.getElementById("amount");

const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swap");

const resultText = document.getElementById("resultText");
const exchangeRate = document.getElementById("exchangeRate");
const message = document.getElementById("message");

// Currency API
const API_URL = "https://open.er-api.com/v6/latest/";

// Available currencies
const currencies = [
    "USD", "INR", "EUR", "GBP", "JPY",
    "AUD", "CAD", "CHF", "CNY", "SGD",
    "AED", "SAR", "NZD", "ZAR", "BDT",
    "PKR", "NPR", "LKR", "MYR", "THB"
];

// Load currencies into dropdowns
function loadCurrencies() {
    currencies.forEach(currency => {
        const option1 = document.createElement("option");
        const option2 = document.createElement("option");

        option1.value = currency;
        option1.textContent = currency;

        option2.value = currency;
        option2.textContent = currency;

        fromCurrency.appendChild(option1);
        toCurrency.appendChild(option2);
    });

    fromCurrency.value = "USD";
    toCurrency.value = "INR";
}

// Convert currency
async function convertCurrency() {

    const enteredAmount = Number(amount.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    message.textContent = "";
    resultText.textContent = "Converting...";
    exchangeRate.textContent = "";

    if (!Number.isFinite(enteredAmount) || enteredAmount <= 0) {
        resultText.textContent = "Invalid amount";
        message.textContent = "Please enter an amount greater than zero.";
        return;
    }

    try {

        // Fetch exchange rates
        const response = await fetch(API_URL + from);

        if (!response.ok) {
            throw new Error("Unable to fetch exchange rates.");
        }

        const data = await response.json();

        if (data.result !== "success" || !data.rates) {
            throw new Error("Exchange rate data is unavailable.");
        }

        const rate = data.rates[to];

        if (typeof rate !== "number") {
            throw new Error("Currency rate not available.");
        }

        // Calculate conversion
        const convertedAmount = enteredAmount * rate;

        // Display result
        resultText.textContent =
            `${enteredAmount.toLocaleString()} ${from} = ` +
            `${convertedAmount.toLocaleString(undefined, {
                maximumFractionDigits: 4
            })} ${to}`;

        exchangeRate.textContent =
            `1 ${from} = ${rate} ${to}`;

    } catch (error) {

        resultText.textContent = "Conversion failed";
        message.textContent =
            error.message + " Please try again.";

        console.error(error);
    }
}

// Swap currencies
swapBtn.addEventListener("click", () => {

    const temp = fromCurrency.value;

    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;

    convertCurrency();
});

// Convert button
convertBtn.addEventListener("click", convertCurrency);

// Update when amount changes
amount.addEventListener("input", convertCurrency);

// Update when currencies change
fromCurrency.addEventListener("change", convertCurrency);
toCurrency.addEventListener("change", convertCurrency);

// Initialize application
loadCurrencies();
convertCurrency();
