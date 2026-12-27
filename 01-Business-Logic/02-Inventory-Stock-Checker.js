const products = [
    { name: "Laptop", stock: 5 },
    { name: "Mouse", stock: 0 },
    { name: "Keyboard", stock: 12 },
    { name: "Monitor", stock: 2 },
    { name: "Headphones", stock: 0 }
];


function checkInventory(products) {

    const result = {
        inStock: [],
        outOfStock: [],
        invalidStock: []
    };

    products.forEach((product) => {
        if (product.stock > 0) {
            result.inStock.push(product.name)

        }
        else if (product.stock === 0) {
            result.outOfStock.push(product.name)
        }
        else if (product.stock < 0) {
            result.invalidStock.push(product.name)
        }
    })

    return result;
}

console.log(checkInventory(products));
