## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-07-01 - Hoisted Intl Formatters vs. toLocaleString
**Learning:** `toLocaleString()` is significantly slower than using a pre-initialized `Intl` formatter instance because it parses the locale and options on every call. In list renderings with hundreds of entries (prices, dates, quantities), this overhead accumulates into measurable main-thread blocking. Benchmarks in this environment showed a ~4.8x speedup using hoisted formatters.
**Action:** For localized applications, hoist `Intl.NumberFormat` and `Intl.DateTimeFormat` instances to the global scope to reuse them across renders.
