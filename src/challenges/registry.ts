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
export const challenges: readonly ChallengeEntry[] = [];
