export type Gender = "men" | "women" | "kid" | "unisex";
export type Season = "summer" | "winter" | "all-season";

export type Product = {
    id: string;
    name: string;
    type: string;
    gender: Gender;
    season: Season;
    brand: string;
    price: number;
    category: string;
    rating: number;
    colors: string[];
    sizes: (string | number)[];
    material: string;
    features: string[];
    inStock: boolean;
    image: string;
    description: string;
};
