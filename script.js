let stocks = [
    { symbol: "AAPL", price: 175.50, change: 1.2 },
    { symbol: "GOOGL", price: 132.45, change: -0.7 },
    { symbol: "TSLA", price: 680.10, change: 2.5 }
];

function displayStocks() {
    const container = document.getElementById("stocks-container");
    container.innerHTML = "";

    stocks.forEach(stock => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <span>${stock.symbol}</span>
            <span>₹${stock.price.toFixed(2)}</span>
            <span class="${stock.change >= 0 ? 'positive' : 'negative'}">
                ${stock.change >= 0 ? '+' : ''}${stock.change.toFixed(2)}%
            </span>
        `;
        container.appendChild(card);
    });
}

function addStock() {
    const symbol = document.getElementById("stock-symbol").value.toUpperCase();
    const price = parseFloat(document.getElementById("stock-price").value);
    const change = parseFloat(document.getElementById("stock-change").value);

    if(symbol && !isNaN(price) && !isNaN(change)) {
        stocks.push({ symbol, price, change });
        displayStocks();
        // Clear input
        document.getElementById("stock-symbol").value = '';
        document.getElementById("stock-price").value = '';
        document.getElementById("stock-change").value = '';
    } else {
        alert("Please enter valid stock info!");
    }
}

// Initialize
displayStocks();
