import { fetchProducts } from "./services/apiService.js";
import { calculateTax } from "./utils/taxCalculator.js";
import { Errorhandle } from "./utils/errorHandling.js";

async function main(): Promise<void> {
    try{
        console.log("Getting products....");

        const products = await fetchProducts();

        console.log(`Successfully fetched ${products.length} products!\n`);

        for (const product of products) {
            product.displayDetails();

            const discountedPrice = product.getPriceWithDiscount();

            const tax = calculateTax(
                discountedPrice,
                product.category
            );

            const totalPrice = discountedPrice + tax;

            console.log(`Tax: $${tax.toFixed(2)}`);
            console.log(`Total Price: $${totalPrice.toFixed(2)}`);
            
        }

    } catch (error) {
        Errorhandle(error);
    }
}

main();