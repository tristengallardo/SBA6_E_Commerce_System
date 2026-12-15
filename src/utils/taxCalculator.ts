export function calculateTax(
    price:number,
    category: string
):number {
    let taxRate = 4.75;

    if(category === "groceries"){
        taxRate = 3;
    }
    return price * (taxRate/100);
}