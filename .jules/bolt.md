## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-09 - Intl Hoisting and Single-Pass Array Reductions
**Learning:** Repeatedly creating `Intl.NumberFormat` or `Intl.DateTimeFormat` instances inside render loops or frequently called functions (like price formatters) creates significant GC pressure and CPU overhead (~8.5x slower than reuse). Similarly, performing multiple `.reduce()` or `.filter()` passes on the same array for different state derivations (e.g., totalPrice and totalItems) is inefficient.
**Action:** Hoist `Intl` formatters to the module level as constants. Consolidate multiple array-based state derivations into a single `useMemo` block using a one-pass `for...of` loop to minimize iterations and intermediate object allocations.
