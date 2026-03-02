## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-03-02 - Single-Pass useMemo for Derived State
**Learning:** Consolidating multiple derived values (total price, item count) into a single `useMemo` with a `for...of` loop reduces GC pressure and redundant iterations compared to multiple `.reduce()` calls.
**Action:** Prefer single-pass loops for related derived state calculations.
