// 1. type mark
const name: string = "americano";
const price: number = 3000;
const size: string = "tall"

let quantity: number = 2;
quantity = quantity + 1;

// 2. sequence mark
const prices: number[] = [3000, 4000];
console.log(prices);

// 3. function parameter's type, return type(함수 매개 변수의 타입, 반환 타입)
function total(price: number, quantity: number): number {
    return price * quantity;
}

console.log(total(price, quantity));

// 4. type creation(타입 생성)


// 4-1. type category creation(| union)
export type Category = "coffee" | "tea" | "icecream";

// 4-2. menu creation
export type Menu = {
    id: number;
    nmae: string;
    price: number;
    category: Category;
};

// 4-3. shopping cart creation
export type CartItem = {
    menu: Menu;
    quantity: number;
};