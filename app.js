alert("Hello World");
function filterPrices(prices, minPrice, maxPrice) {
    return prices.filter(function(price) {
        return price >= minPrice && price <= maxPrice;
    });
}