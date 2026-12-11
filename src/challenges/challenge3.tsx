/*

Build a type-safe Generic Collection Query & Indexing Helper using generic type parameters (<T>), extends constraints, and indexed access types (T[K]).

Requirements
Write a generic function pluck<T, K extends keyof T>(items: readonly T[], key: K): T[K][] that extracts an array of values for a given property key from every item in items without mutating the input array.

Write a generic function groupBy<T, K extends keyof T>(items: readonly T[], key: K): Map<T[K], T[]> that groups items into a Map keyed by item[key].

Write a generic lookup helper findBy<T, K extends keyof T>(items: readonly T[], key: K, value: T[K]): T | undefined that returns the first item where item[key] === value.

Starter Code
TypeScript
interface Task {
  id: number;
  title: string;
  status: "todo" | "in-progress" | "done";
  priority: 1 | 2 | 3;
}

// 1. Implement pluck<T, K extends keyof T>
function pluck<T, K extends keyof T>(items: readonly T[], key: K): T[K][] {
  return [];
}

// 2. Implement groupBy<T, K extends keyof T>
function groupBy<T, K extends keyof T>(items: readonly T[], key: K): Map<T[K], T[]> {
  return new Map();
}

// 3. Implement findBy<T, K extends keyof T>
function findBy<T, K extends keyof T>(items: readonly T[], key: K, value: T[K]): T | undefined {
  return undefined;
}

// Test data
const tasks: Task[] = [
  { id: 1, title: "Setup Vite", status: "done", priority: 1 },
  { id: 2, title: "Build UI", status: "in-progress", priority: 2 },
  { id: 3, title: "Write Tests", status: "in-progress", priority: 1 },
];

console.log(pluck(tasks, "title"));           // ["Setup Vite", "Build UI", "Write Tests"]
console.log(groupBy(tasks, "status"));        // Map { "done" => [...], "in-progress" => [...] }
console.log(findBy(tasks, "priority", 2));    // { id: 2, title: "Build UI", ... }

Bonus Constraint
Verify that TypeScript rejects invalid keys or mismatched value types at compile time (e.g., pluck(tasks, "nonExistent") or findBy(tasks, "priority", "high") should fail tsc) without using any type assertions (as).

*/


interface Task {
  id: number;
  title: string;
  status: "todo" | "in-progress" | "done";
  priority: 1 | 2 | 3;
}
// Implement pluck<T, K extends keyof T>
function pluck<T, K extends keyof T>(items: readonly T[], key: K): T[K][] {
  const result: T[K][] = items.map(item => item[key]);
  return result;
}
// Implement groupBy<T, K extends keyof T>
function groupBy<T, K extends keyof T>(items: readonly T[], key: K): Map<T[K], T[]> {
  const result = new Map<T[K], T[]>();
  for (const item of items) {
    const keyValue = item[key];
    if (!result.has(keyValue)) {
      result.set(keyValue, []);
    }
    result.get(keyValue)!.push(item);
  }
  return result;
}

// Implement findBy<T, K extends keyof T>
function findBy<T, K extends keyof T>(items: readonly T[], key: K, value: T[K]): T | undefined {
  for (const item of items) {
    if (item[key] === value) {
      return item;
    }
  }
  return undefined;
}

// Test Data
const tasks: Task[] = [
  { id: 1, title: "Setup Vite", status: "done", priority: 1 },
  { id: 2, title: "Build UI", status: "in-progress", priority: 2 },
  { id: 3, title: "Write Tests", status: "in-progress", priority: 1 },
];

function Challenge3Component() {
    const titles = pluck(tasks, "title");
    const groupedByStatus = groupBy(tasks, "status");
    const taskWithPriority2 = findBy(tasks, "priority", 2);


    return (
      <div>
        <h2>Challenge 3 Component</h2>
        <p>Titles:</p><p> {JSON.stringify(titles)}</p>
        <p>Grouped by Status:</p><p> {JSON.stringify(Array.from(groupedByStatus.entries()))}</p>
        <p>Task with Priority 2:</p><p> {JSON.stringify(taskWithPriority2)}</p>
      </div>
    );
}

export default Challenge3Component;