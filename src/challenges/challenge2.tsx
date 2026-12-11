/*

Build a type-safe Notification & Event Dispatcher using discriminated unions and exhaustive type checking (never).

Requirements
Define a discriminated union type AppEvent using a common type literal property with three variants:

"ORDER_PLACED": { type: "ORDER_PLACED"; orderId: string; amount: number }

"PAYMENT_FAILED": { type: "PAYMENT_FAILED"; orderId: string; reason: string; retryable: boolean }

"SHIPPED": { type: "SHIPPED"; orderId: string; trackingCode?: string }

Write a helper function assertNever(value: never): never that throws an Error with an informative message.

Write a function formatEventMessage(event: AppEvent): string using a switch statement over event.type:

"ORDER_PLACED" → "Order #<orderId> confirmed ($<amount>)."

"PAYMENT_FAILED" → "Payment failed for #<orderId>: <reason> (Retryable)" or "(Final)" depending on retryable.

"SHIPPED" → "Order #<orderId> shipped! Tracking: <trackingCode>" (or "Pending" if trackingCode is omitted).

default branch must call assertNever(event) so TypeScript throws a compile-time error if a fourth event variant is ever added to AppEvent without updating the switch.

Starter Code
TypeScript
// 1. Define AppEvent discriminated union here

// 2. Implement assertNever helper here
function assertNever(value: never): never {
  throw new Error(`Unhandled event: ${JSON.stringify(value)}`);
}

// 3. Implement formatEventMessage here
function formatEventMessage(event: AppEvent): string {
  // Use switch (event.type) + assertNever in default
  return "";
}

// Test data
const events: AppEvent[] = [
  { type: "ORDER_PLACED", orderId: "A101", amount: 130 },
  { type: "PAYMENT_FAILED", orderId: "A102", reason: "Insufficient funds", retryable: true },
  { type: "SHIPPED", orderId: "A101" },
];

events.forEach((e) => console.log(formatEventMessage(e)));
Bonus Constraint
Test your exhaustiveness check by temporarily adding a 4th variant (e.g., { type: "CANCELLED"; orderId: string }) to AppEvent and verifying that TypeScript flags a compile-time error on assertNever(event) before removing it.

*/



function Challenge2Component() {
    return (
        <>
        </>
    )
}

export default Challenge2Component;