const prices = [1200, 2500, 800, 1500];

const quantities = [2, 1, 3, 2];


function calculateCartTotal(prices, quantities) {

    if (prices.length !== quantities.length) {
        return "Invalid cart Data"
    }

    const hasInvalidPrice = prices.some(price => price <= 0);

    if (hasInvalidPrice) {
        return "Price must be greater than 0.";
    }

    const hasInvalidQuantity = quantities.some(quantity => quantity <= 0);

    if (hasInvalidQuantity) {
        return "Quantity must be greater than 0.";
    }

    let subTotal = prices.reduce((total, current, index) => {

        const quantity = quantities[index];
        return total + (current * quantity);
    }, 0)

    return subTotal;
}

console.log(calculateCartTotal(prices, quantities));