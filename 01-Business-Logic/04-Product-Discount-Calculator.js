const products = [
    { name: "Laptop", price: 100000, discount: 10 },
    { name: "Mouse", price: 2000, discount: 5 },
    { name: "Keyboard", price: 5000, discount: 20 },
    { name: "Monitor", price: 30000, discount: 15 }
];

function calculateDiscountedPrices(products) {

    const updatedData = products.map((product) => {

        const discountAmount = (product.price * product.discount) / 100;
        return {
            ...product,
            finalPrice: product.price - discountAmount
        }
    })

    return updatedData;
}

console.log(calculateDiscountedPrices(products));
