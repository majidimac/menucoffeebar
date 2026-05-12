## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-05-12 - Intl Formatter Hoisting
**Learning:** Repeatedly calling `toLocaleString` or instantiating `Intl` objects inside render loops or frequently called functions (like `formatPrice`) adds significant CPU overhead and GC pressure. Hoisting them to the global scope can yield 5x-8x speedups for formatting operations.
**Action:** Always hoist `Intl` formatters for numbers and dates to the global scope or a stable context.
