## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-03-24 - Efficient Intl Formatting
**Learning:** Using `toLocaleString` or re-instantiating `Intl.NumberFormat` and `Intl.DateTimeFormat` inside a render loop is extremely expensive. Caching `Intl` instances at the module level is approximately 27x faster for numbers and 2.4x faster for dates.
**Action:** Always define `Intl` formatters as global constants and pass numeric timestamps directly to them to avoid both the overhead of repeated instantiation and the memory allocation of `new Date()` objects within render loops.
