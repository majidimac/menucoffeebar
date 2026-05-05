## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-15 - Intl Formatter Hoisting
**Learning:** Reusing hoisted global Intl formatters (NumberFormat, DateTimeFormat) is significantly faster than calling toLocaleString/toLocaleDateString on every render. Benchmarking showed ~4.4x - 5x speedup for number formatting and ~1.4x for date/time formatting.
**Action:** Always hoist Intl formatters outside the component and reuse them to avoid the overhead of repeated instantiation.
