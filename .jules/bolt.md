## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-02-09 - Intl.NumberFormat Efficiency
**Learning:** Creating a new `Intl.NumberFormat` instance or calling `toLocaleString` repeatedly inside a render loop or large map operation creates significant overhead and memory pressure.
**Action:** Instantiate `Intl` formatters once as global constants to be reused throughout the application lifecycle.
