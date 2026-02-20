## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-09 - Intl Formatter Reuse
**Learning:** `Intl.NumberFormat` and `Intl.DateTimeFormat` constructors are computationally expensive. Creating them inside render loops or frequently called utility functions (like `formatPrice`) creates significant overhead and memory churn.
**Action:** Define `Intl` formatters as global constants outside of components to reuse the same instance across the entire application lifecycle.

## 2026-02-09 - Consolidating Derived State
**Learning:** Multiple `useMemo` hooks iterating over the same array to calculate different metrics (e.g., total price and total count) leads to redundant O(n) passes.
**Action:** Consolidate related calculations into a single `useMemo` block that uses a single `.reduce()` or loop to compute all required values in one pass.
