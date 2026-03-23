## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-12 - Intl Formatter Reuse
**Learning:** `toLocaleString` and its variants (`toLocaleTimeString`, `toLocaleDateString`) are significantly slower (~40% in benchmarks) than cached `Intl` formatter instances because they instantiate a new formatter object on every call. In list-heavy views, this also creates garbage collection pressure from repeated `Date` and formatter object allocations.
**Action:** Re-use `Intl.NumberFormat` and `Intl.DateTimeFormat` instances as global constants. Pass numeric timestamps directly to these formatters to avoid redundant `new Date()` allocations.
