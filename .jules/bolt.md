## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-04-02 - Intl Formatter Performance Benchmark
**Learning:** Reusing global Intl formatters (NumberFormat, DateTimeFormat) is significantly more efficient than calling .toLocaleString() on every render, especially in hot loops. Benchmarking in Node.js showed a ~20% improvement for localized timestamps when avoiding Date object creation and reusing the formatter. Previous measurements in browser environments have shown even larger gains (up to 8.5x).
**Action:** Always prefer global, module-level Intl constants for localization in React components.
