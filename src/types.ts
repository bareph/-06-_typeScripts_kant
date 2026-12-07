// 4. type creation(타입 생성)


// 4-1. type category creation(| union)
export type Category = "coffee" | "tea" | "icecream";

// 4-2. menu creation
export type Menu = {
    id: number;
    name: string;
    price: number;
    category: Category;
};

// 4-3. shopping cart creation
export type CartItem = {
    menu: Menu;
    quantity: number;
};