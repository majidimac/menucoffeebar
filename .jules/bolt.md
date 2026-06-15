## 2026-02-09 - Component Hoisting Performance
**Learning:** Defining sub-components inside a parent component's render function causes them to be re-created on every render, leading to full unmount/remount cycles for the entire sub-tree. This is especially costly when the sub-component contains large assets or complex DOM structures.
**Action:** Always hoist sub-components outside the parent or ensure they are properly memoized and stable across renders.
## 2025-06-15 - Intl Formatter Hoisting
**Learning:** Repeatedly calling `.toLocaleString`, `.toLocaleDateString`, or `.toLocaleTimeString` inside React render cycles (especially in lists) causes significant performance overhead due to constant instantiation of `Intl` objects.
**Action:** Always hoist `Intl.NumberFormat` and `Intl.DateTimeFormat` to the global scope or memoize them to reuse instances across renders.
