export function calculateTax(price, category) {
    let taxRate = 4.75;
    if (category === "groceries") {
        taxRate = 3;
    }
    return price * (taxRate / 100);
}
//# sourceMappingURL=taxCalculator.js.map