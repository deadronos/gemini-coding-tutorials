import type { ComponentType } from "react";

export interface ChallengeEntry {
  slug: string;
  title: string;
  summary: string;
  component: ComponentType;
}

/**
 * Register coding challenge subpages here.
 *
 * Example:
 *   import { TwoSumPage } from "./01-two-sum";
 *   export const challenges: readonly ChallengeEntry[] = [
 *     {
 *       slug: "two-sum",
 *       title: "01. Two Sum",
 *       summary: "Interactive hash-map solution visualizer.",
 *       component: TwoSumPage,
 *     },
 *   ];
 */
export const challenges: readonly ChallengeEntry[] = [
    {
      slug: "challenge-1",
      title: "01. Inventory & Cart Total Calculator",
      summary: "Build a type-safe Inventory & Cart Total Calculator using interfaces and union types.",
      component: (await import("./challenge1")).default,
    },
    {
      slug: "challenge-2",
      title: "02. Notification & Event Dispatcher",
      summary: "Build a type-safe Notification & Event Dispatcher using discriminated unions and exhaustive type checking.",
      component: (await import("./challenge2")).default,
    },
    {
      slug: "challenge-3",
      title: "03. Generic Collection Query & Indexing Helper",
      summary: "Build a type-safe Generic Collection Query & Indexing Helper using generic type parameters, extends constraints, and indexed access types.",
      component: (await import("./challenge3")).default,
    },
    {
      slug: "challenge-4",
      title: "04. User Profile Validator & Patch",
      summary: "Build a type-safe User Profile Validator & Patch using type predicates, unknown narrowing, and utility types.",
      component: (await import("./challenge4")).default,
    }
];
