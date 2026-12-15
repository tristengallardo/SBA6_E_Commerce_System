import {calculateDiscount} from "../utils/discountCalculator.js"

export class Product{
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
    rating:number;
    stock: number;
    brand?: string;
    thumbnail?: string;

    constructor(data: {
        id:number;
        title: string;
        description: string;
        category: string;
        price: number;
        discountPercentage: number;
        rating:number;
        stock: number;
        brand?: string;
        thumbnail?: string;
    }) {
        this.id = data.id;
        this.title = data.title;
        this.description = data.description;
        this.category = data.category;
        this.price = data.price;
        this.discountPercentage = data.discountPercentage;
        this.rating = data.rating;
        this.stock = data.stock;
        this.brand = data.brand ?? "Unknown";
        this.thumbnail = data.thumbnail ?? "";
    }

    displayDetails(): void{
        console.log(`Product: ${this.title}, Brand: ${this.brand}, Category: ${this.category}, Price: ${this.price}, Discount: ${this.discountPercentage}%, Rating: ${this.rating}, Stock: ${this.stock}, Final Price: ${this.getPriceWithDiscount().toFixed(2)}`);
    }

    getPriceWithDiscount(): number {
        const discount = calculateDiscount(
            this.price,
            this.discountPercentage
        );

        return this.price-discount;
    }
}

