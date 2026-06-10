## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.

## 2026-06-10 - Intl Formatter Hoisting
**Learning:** Instantiating `Intl` formatters (like `Intl.NumberFormat` or `Intl.DateTimeFormat`) inside a render loop or frequently called utility functions is expensive due to locale lookup and object initialization. Hoisting them to a module-level constant provides a significant performance boost (~7.3x faster for large datasets).
**Action:** Always hoist `Intl` formatters to the top level of the file when used for repeated formatting tasks.
