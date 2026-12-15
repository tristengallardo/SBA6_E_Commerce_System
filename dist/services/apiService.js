import { Product } from "../models/Product.js";
import { ApiError } from "../utils/errorHandling.js";
export async function fetchProducts() {
    try {
        const response = await fetch("https://dummyjson.com/products");
        if (!response.ok) {
            throw new ApiError("Failed to fetch products");
        }
        const data = await response.json();
        return data.products.map((product) => new Product(product));
    }
    catch (error) {
        if (error instanceof ApiError) {
            throw error;
        }
        throw new ApiError("Unable to connect");
    }
}
//# sourceMappingURL=apiService.js.map