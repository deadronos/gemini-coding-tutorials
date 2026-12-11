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


import { useState, useEffect } from "react";

const AllowedEventTypes = ["ORDER_PLACED", "PAYMENT_FAILED", "SHIPPED"] as const;

type AppEvent =
  | { type: "ORDER_PLACED"; orderId: string; amount: number }
  | { type: "PAYMENT_FAILED"; orderId: string; reason: string; retryable: boolean }
  | { type: "SHIPPED"; orderId: string; trackingCode?: string };

function Button({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
    return <button onClick={onClick}>{children}</button>;
}

function ButtonGroup({ children }: { children: React.ReactNode }) {
    return <div>{children}</div>;
}

function DispatchButtonsComponent({events, setEvents}: {events: AppEvent[], setEvents: React.Dispatch<React.SetStateAction<AppEvent[]>>}) {
    function handleDispatch(event: AppEvent) {
        if ((AllowedEventTypes as readonly string[]).includes(event.type)) {
            console.log("Dispatching event:", event);
            setEvents((prevEvents) => [...prevEvents, event]);
        } else {
            console.error("Attempted to dispatch unsupported event:", event);
        }
        
    }

    return (
        <ButtonGroup>
            <Button onClick={() => handleDispatch({ type: "ORDER_PLACED", orderId: "A101", amount: 130 })}>Place Order</Button>
            <Button onClick={() => handleDispatch({ type: "PAYMENT_FAILED", orderId: "A102", reason: "Insufficient funds", retryable: true })}>Fail Payment</Button>
            <Button onClick={() => handleDispatch({ type: "SHIPPED", orderId: "A101" })}>Ship Order</Button>
            {/*<Button onClick={() => handleDispatch({ type: "CANCELLED", orderId: "A101" })}>Cancel Order</Button>*/}
        </ButtonGroup>
    );
}

function formatEventMessage(event: AppEvent): string {
    switch (event.type) {
        case "ORDER_PLACED":
            return `Order #${event.orderId} confirmed (amount ${event.amount}).`;
        case "PAYMENT_FAILED":
            return `Payment failed for order #${event.orderId}: reason: ${event.reason} ${event.retryable? "(Retryable)" : "(FINAL)"}.`;
        case "SHIPPED":
            return `Order #${event.orderId} shipped!, Tracking: ${event.trackingCode ?? "Pending"}.`;
        default:
            return assertNever(event);
    }
}

function assertNever(x: never): never {
    throw new Error("Unexpected object: " + x);
}

function EventLogPanelComponent({ events }: { events: AppEvent[] }) {

    useEffect(() => {
        console.log("Event log updated:", events);
    }, [events]);

    return (
        <div>
            {events.map((e, idx) => (
                <div key={idx}>{formatEventMessage(e)}</div>
            ))}
        </div>
    );
}


function Challenge2Component() {
    const [events, setEvents] = useState<AppEvent[]>([]);

    return (
        <>
        <div>
            Expected Test: Click Place Order, Fail Payment, Ship Order, Cancel Order buttons in sequence.
            The event log below should reflect the sequence of dispatched events.
        </div>
        <div>
            <hr />
            <DispatchButtonsComponent events={events} setEvents={setEvents} />
            <hr />
            <EventLogPanelComponent events={events} />
        </div>
        <div>
            With the 4th type in source, tsc logs:
            <pre>
npx tsc
challenge2.tsx:89:53 - error TS2322: Type '"CANCELLED"' is not assignable to type '"ORDER_PLACED" | "PAYMENT_FAILED" | "SHIPPED"'.

89    

Found 1 error in challenge2.tsx:89
            </pre>        </div>
        </>
    )
}

export default Challenge2Component;