/* 
Build a type-safe Inventory & Cart Total Calculator using interfaces and union types.
Requirements
Define a Category union type limited to "electronics" | "books" | "clothing".
Define a Product interface with id (number), name (string), price (number), category (Category), and an optional discountPercent (number).
Write a function calculateTotal(items: Product[]): number that sums the prices of all products, applying discountPercent (e.g., 20 means 20% off) when present.
Starter Code
TypeScript
// 1. Define Category type here

// 2. Define Product interface here

function calculateTotal(items: Product[]): number {
  // 3. Implement total calculation
  return 0;
}

// Test data
const cart: Product[] = [
  { id: 1, name: "Mechanical Keyboard", price: 100, category: "electronics", discountPercent: 10 },
  { id: 2, name: "TypeScript Handbook", price: 40, category: "books" },
];

console.log(calculateTotal(cart)); // Expected output: 130
Bonus ConstraintEnable "strict": true in your tsconfig.json and ensure discountPercent cannot accidentally produce NaN when omitted.
*/




type Category = "electronics" | "books" | "clothing";

interface Product {
    id: number,
    name: string,
    price: number,
    category:Category,
    discountPercent?: number
}

function safeDiscount(discountPercent?: number): number {
    let discountSafe=0;
    if (discountPercent !== undefined && !isNaN(discountPercent)) {
        if (discountPercent>100)
            discountSafe = 1;
        else if (discountPercent < 0)
            discountSafe = 0;
        else
            discountSafe = discountPercent / 100;
            
    }
    return discountSafe;
}

function calculateTotal(items: Product[]): number {
    let total:number =0;
    for (const item of items) {
        let discount:number = safeDiscount(item.discountPercent);
        total += item.price * (1 - discount);
    }
    return total;
}

const cart: Product[] = [
  { id: 1, name: "Mechanical Keyboard", price: 100, category: "electronics", discountPercent: 10 },
  { id: 2, name: "TypeScript Handbook", price: 40, category: "books" },
];
console.log(calculateTotal(cart)); // Expected output: 130

function Challenge1Component() {
    return (
      <>
        <div>Challenge 1 Component</div>
        <div>Build a type-safe Inventory & Cart Total Calculator using interfaces and union types</div>
        <div>Cart Items:</div>
        <ul>
          {cart.map(item => (
            <li key={item.id}>{item.name} - ${item.price} {item.discountPercent ? `(Discount: ${item.discountPercent}%)` : ''}</li>
          ))}
        </ul>
        
        <div>Cart Total: {calculateTotal(cart)}</div>
      </>
    );
}

export default Challenge1Component;