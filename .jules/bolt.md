## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2025-03-15 - Intl.NumberFormat and State Consolidation
**Learning:** `Intl.NumberFormat` is ~8.5x faster than `toLocaleString` when pre-instantiated as a constant, as it avoids the expensive overhead of creating a new formatter on every render. Additionally, consolidating multiple array-derived states (like total price and item count) into a single `useMemo` with a single-pass `for...of` loop reduces GC pressure and iteration overhead compared to multiple `.reduce()` calls.
**Action:** Pre-instantiate global formatters and combine related derived computations into single-pass loops.
